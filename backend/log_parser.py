import re
import pandas as pd
from datetime import datetime

# Regex pattern to match generic log format: [Timestamp] [Severity] [Module] Message
# e.g. [2026-06-17 02:15:01] [WARNING] [Auth] Failed login attempt for user root from 203.0.113.45
LOG_PATTERN = re.compile(
    r"\[(?P<timestamp>[^\]]+)\] \[(?P<severity>[^\]]+)\] \[(?P<module>[^\]]+)\] (?P<message>.*)"
)

# Optional specific patterns to extract more detail from messages
FAILED_LOGIN_PATTERN = re.compile(r"Failed login attempt for user (?P<user>\S+) from (?P<ip>\S+)")
SUCCESS_LOGIN_PATTERN = re.compile(r"User (?P<user>\S+) successfully logged in from (?P<ip>\S+)")
LOGOUT_PATTERN = re.compile(r"User (?P<user>\S+) successfully logged out")

def parse_log_line(line):
    """Parses a single log line into a dictionary."""
    match = LOG_PATTERN.match(line.strip())
    if not match:
        return None
    
    data = match.groupdict()
    
    # Try to parse timestamp
    try:
        data['timestamp'] = datetime.strptime(data['timestamp'], "%Y-%m-%d %H:%M:%S")
    except ValueError:
        pass # keep as string if parsing fails
        
    message = data['message']
    
    # Defaults
    data['user'] = "N/A"
    data['ip'] = "N/A"
    data['event_type'] = "System Event"
    data['status'] = "Info"
    
    # Extract details based on message content
    if fail_match := FAILED_LOGIN_PATTERN.search(message):
        data['user'] = fail_match.group('user')
        data['ip'] = fail_match.group('ip')
        data['event_type'] = "Failed Login"
        data['status'] = "Failure"
    elif success_match := SUCCESS_LOGIN_PATTERN.search(message):
        data['user'] = success_match.group('user')
        data['ip'] = success_match.group('ip')
        data['event_type'] = "Successful Login"
        data['status'] = "Success"
    elif logout_match := LOGOUT_PATTERN.search(message):
        data['user'] = logout_match.group('user')
        data['event_type'] = "Logout"
        data['status'] = "Success"
    elif "error" in message.lower() or data['severity'].upper() == "ERROR":
        data['event_type'] = "Error"
        data['status'] = "Error"
    elif "warning" in message.lower() or data['severity'].upper() == "WARNING":
        data['event_type'] = "Warning"
        data['status'] = "Warning"
        
    return data

def parse_log_file(file_content):
    """
    Parses full file content (string) and returns a Pandas DataFrame and raw dict list.
    """
    parsed_data = []
    
    # Handle different line endings
    lines = file_content.splitlines()
    for line in lines:
        if not line.strip():
            continue
        parsed_line = parse_log_line(line)
        if parsed_line:
            parsed_data.append(parsed_line)
            
    df = pd.DataFrame(parsed_data)
    return df, parsed_data
