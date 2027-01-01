import os
import re

def search_files(directory):
    patterns = [r'vanshi', r'naman', r'vardanveer']
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith(('.html', '.js', '.css', '.txt')):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                        for i, line in enumerate(content.split('\n')):
                            for pattern in patterns:
                                if re.search(pattern, line, re.IGNORECASE):
                                    print(f"Match found in {filepath} on line {i+1}: {line.strip()}")
                except Exception as e:
                    pass

if __name__ == '__main__':
    search_files('c:/Users/AM/Desktop/WEB_KLOAZ')
