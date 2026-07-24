from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import io
import traceback
import pandas as pd
from datetime import datetime

from log_parser import parse_log_file
from threat_engine import analyze_logs

app = Flask(__name__)
CORS(app)

SAMPLES_DIR = os.path.join(os.path.dirname(__file__), 'samples')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in the request'}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
        
    if file:
        try:
            content = file.read().decode('utf-8', errors='ignore')
            groq_api_key = request.headers.get('X-Groq-Api-Key')
            return process_log_content(content, groq_api_key)
        except Exception as e:
            traceback.print_exc()
            return jsonify({'error': str(e)}), 500

@app.route('/api/sample/<sample_name>', methods=['GET'])
def get_sample(sample_name):
    # Sanitize sample_name to prevent directory traversal
    safe_name = os.path.basename(sample_name)
    file_path = os.path.join(SAMPLES_DIR, f"{safe_name}.log")
    
    if not os.path.exists(file_path):
        return jsonify({'error': 'Sample file not found'}), 404
        
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        groq_api_key = request.headers.get('X-Groq-Api-Key')
        return process_log_content(content, groq_api_key)
    except Exception as e:
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

def process_log_content(content, groq_api_key=None):
    # Parse logs
    df, raw_logs = parse_log_file(content)
    
    # Run threat engine
    analysis_results = analyze_logs(df, groq_api_key)
    
    # Convert dataframe data for charting (e.g. Activity Timeline)
    timeline_data = []
    if not df.empty and 'timestamp' in df.columns:
        # Convert timestamp column safely to datetime
        ts_series = pd.to_datetime(df['timestamp'], errors='coerce')
        valid_ts_df = df[ts_series.notna()].copy()
        if not valid_ts_df.empty:
            valid_ts_df['minute'] = ts_series[ts_series.notna()].dt.floor('min')
            timeline = valid_ts_df.groupby('minute').size().reset_index(name='count')
            timeline_data = [
                {'time': row['minute'].strftime('%H:%M'), 'events': int(row['count'])}
                for _, row in timeline.iterrows() if pd.notna(row['minute'])
            ]
        
    # Failed logins by IP for chart
    failed_ips_data = []
    if not df.empty and 'event_type' in df.columns:
        failed_df = df[df['event_type'] == 'Failed Login']
        if not failed_df.empty:
            ip_counts = failed_df.groupby('ip').size().reset_index(name='count').sort_values('count', ascending=False).head(10)
            failed_ips_data = [
                {'ip': str(row['ip']), 'attempts': int(row['count'])}
                for _, row in ip_counts.iterrows() if row['ip'] != 'N/A'
            ]
            
    # Event Distribution
    event_distribution = []
    if not df.empty and 'status' in df.columns:
        status_counts = df['status'].value_counts().reset_index()
        event_distribution = [
            {'name': str(row['status']), 'value': int(row['count'])}
            for _, row in status_counts.iterrows()
        ]

    # Convert timestamps to strings in raw_logs
    for log in raw_logs:
        if isinstance(log.get('timestamp'), (pd.Timestamp, datetime)) or hasattr(log.get('timestamp'), 'strftime'):
            log['timestamp'] = log['timestamp'].strftime('%Y-%m-%d %H:%M:%S')

    return jsonify({
        'logs': raw_logs,
        'metrics': analysis_results['metrics'],
        'threats': analysis_results['threats'],
        'assessment': analysis_results['assessment'],
        'charts': {
            'timeline': timeline_data,
            'failedIps': failed_ips_data,
            'eventDistribution': event_distribution
        }
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)

