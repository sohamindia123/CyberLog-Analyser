import pandas as pd
from groq import Groq
import json

def analyze_logs(df, groq_api_key=None):
    """
    Analyzes the dataframe and generates threat intelligence.
    Returns:
        metrics: Dict with summary stats
        threats: List of identified threats
        risk_level: String (Low, Medium, High, Critical)
        risk_reason: String explaining the risk
        recommendation: String
    """
    if df.empty:
        return default_empty_analysis()

    # Calculate basic metrics
    total_events = len(df)
    failed_logins = len(df[df['event_type'] == 'Failed Login'])
    successful_logins = len(df[df['event_type'] == 'Successful Login'])
    
    unique_ips = df['ip'].nunique()
    if "N/A" in df['ip'].values:
        # Subtract 1 if N/A is present
        unique_ips -= 1

    suspicious_events = len(df[df['severity'].isin(['WARNING', 'ERROR'])])

    metrics = {
        'total_events': total_events,
        'failed_logins': failed_logins,
        'successful_logins': successful_logins,
        'unique_ips': unique_ips,
        'suspicious_events': suspicious_events
    }

    # Threat Detection Rules
    threats = []
    
    # Rule 1: Brute Force Detection
    # Look for IPs with high number of failed logins
    failed_df = df[df['event_type'] == 'Failed Login']
    brute_force_threshold = 5
    
    failed_by_ip = failed_df.groupby('ip').size()
    for ip, count in failed_by_ip.items():
        if count >= brute_force_threshold and ip != "N/A":
            threats.append({
                'type': 'Brute Force Attack',
                'target': ip,
                'count': int(count),
                'severity': 'Critical',
                'description': f'Multiple failed logins ({count}) detected from IP {ip}'
            })

    # Rule 2: Suspicious Error Rate
    # If error rate is > 10% of total logs
    error_count = len(df[df['severity'] == 'ERROR'])
    if total_events > 10 and (error_count / total_events) > 0.1:
         threats.append({
                'type': 'High Error Rate',
                'target': 'System',
                'count': int(error_count),
                'severity': 'High',
                'description': f'High number of system errors detected ({error_count} errors)'
            })

    # Risk Classification
    risk_level = "Low"
    risk_reason = "No significant threats detected. Normal baseline activity."
    recommendation = "Continue standard monitoring."

    if threats:
        critical_threats = [t for t in threats if t['severity'] == 'Critical']
        high_threats = [t for t in threats if t['severity'] == 'High']
        
        if critical_threats:
            risk_level = "Critical Risk"
            risk_reason = "Critical threats identified: " + " | ".join([t['description'] for t in critical_threats])
            recommendation = "Immediate action required. Block malicious IPs and review authentication controls."
        elif high_threats:
            risk_level = "High Risk"
            risk_reason = "High-severity threats identified: " + " | ".join([t['description'] for t in high_threats])
            recommendation = "Investigate highlighted anomalies. Review system health and error logs."
        else:
            risk_level = "Medium Risk"
            risk_reason = "Some suspicious activity detected."
            recommendation = "Monitor affected systems closely."
    elif failed_logins > 0:
        risk_level = "Medium Risk"
        risk_reason = f"Detected {failed_logins} failed login attempts, though below alerting thresholds."
        recommendation = "Review login attempts if they persist."

    # Groq AI Integration
    if groq_api_key:
        try:
            client = Groq(api_key=groq_api_key)
            prompt = f"""You are a Senior Cybersecurity Analyst in a SOC. Based on the following log metrics and detected threats, provide a professional, actionable security assessment.
            
Metrics:
- Total Events: {total_events}
- Failed Logins: {failed_logins}
- Successful Logins: {successful_logins}
- Unique IPs: {unique_ips}
- Suspicious Events: {suspicious_events}

Detected Threats: {json.dumps(threats, indent=2)}

Provide your response in strict JSON format with exactly three string keys:
{{
  "riskLevel": "Low | Medium Risk | High Risk | Critical Risk",
  "reason": "A concise, professional explanation of the risk (1-2 sentences).",
  "recommendation": "A professional, actionable recommendation (1-2 sentences)."
}}
Do not include markdown blocks like ```json, just output the raw JSON object.
"""
            completion = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.2,
                max_completion_tokens=256
            )
            response_text = completion.choices[0].message.content.strip()
            # Strip markdown if Groq includes it
            if response_text.startswith("```json"):
                response_text = response_text[7:]
            if response_text.endswith("```"):
                response_text = response_text[:-3]
                
            ai_assessment = json.loads(response_text)
            risk_level = ai_assessment.get("riskLevel", risk_level)
            risk_reason = ai_assessment.get("reason", risk_reason)
            recommendation = ai_assessment.get("recommendation", recommendation)
        except Exception as e:
            print(f"Groq API Error: {e}")
            # Fallback to static analysis on error

    return {
        'metrics': metrics,
        'threats': threats,
        'assessment': {
            'riskLevel': risk_level,
            'reason': risk_reason,
            'recommendation': recommendation
        }
    }

def default_empty_analysis():
    return {
        'metrics': {
            'total_events': 0, 'failed_logins': 0, 'successful_logins': 0, 
            'unique_ips': 0, 'suspicious_events': 0
        },
        'threats': [],
        'assessment': {
            'riskLevel': 'Low',
            'reason': 'No data analyzed.',
            'recommendation': 'Upload a log file to begin analysis.'
        }
    }
