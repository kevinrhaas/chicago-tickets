"""List full-given-name alphabetical affiliations for human role/identity review.

Usage: python3 parenthetical_candidates.py directory_fronts.json edwards_djvu.txt
Input OCR and scope are recorded on T-3992. Each output line is a discovery
candidate. The parenthesis alone does not establish role, residence or identity.
"""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import re


def normalized(text):
    return ' '.join(re.findall('[a-z]+', text.lower()))


def candidates(firms, lines):
    firm_ids = defaultdict(list)
    for firm in firms:
        firm_ids[normalized(firm['name'])].append(firm['id'])
    for line_number, line in enumerate(lines, 1):
        for affiliation in re.finditer(r'\(([^()]+)\)', line):
            if ' & ' not in affiliation[1]:
                continue
            ids = firm_ids.get(normalized(affiliation[1]))
            name = ' '.join(line[:affiliation.start()].split())
            if ids and re.match(r'^\w{2,}\.?\s+[A-Z][a-z]{2,}', name):
                yield {'line': line_number, 'listing': ' '.join(line.split()), 'candidate_firms': ids}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('catalog', type=Path)
    parser.add_argument('ocr', type=Path)
    args = parser.parse_args()
    with args.ocr.open(encoding='utf-8') as lines:
        for row in candidates(json.loads(args.catalog.read_text())['firms'], lines):
            print(json.dumps(row, ensure_ascii=False))
