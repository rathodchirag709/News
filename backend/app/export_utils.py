"""
Export utilities for generating PDF, Excel, and CSV reports
"""

from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from io import BytesIO
import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill
import csv
from datetime import datetime
import pandas as pd

def generate_pdf_report(analysis_data, user_info=None):
    """Generate PDF report from analysis data"""
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    story = []
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#667eea'),
        spaceAfter=30,
        alignment=TA_CENTER
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=16,
        textColor=colors.HexColor('#333333'),
        spaceAfter=12
    )
    
    # Title
    title = Paragraph("NewsSense AI - Sentiment Analysis Report", title_style)
    story.append(title)
    story.append(Spacer(1, 0.3*inch))
    
    # Report Info
    report_date = datetime.now().strftime("%B %d, %Y %H:%M")
    info_text = f"<b>Generated:</b> {report_date}"
    if user_info:
        info_text += f"<br/><b>User:</b> {user_info.get('name', 'N/A')}"
    story.append(Paragraph(info_text, styles['Normal']))
    story.append(Spacer(1, 0.3*inch))
    
    # Summary Section
    if isinstance(analysis_data, list):
        # Multiple analyses
        story.append(Paragraph(f"Total Analyses: {len(analysis_data)}", heading_style))
        story.append(Spacer(1, 0.2*inch))
        
        # Create summary table
        table_data = [['#', 'Title', 'Sentiment', 'Score', 'Date']]
        for idx, item in enumerate(analysis_data[:20], 1):  # Limit to 20
            title = item.get('title', 'Untitled')[:40]
            sentiment = item.get('sentiment', 'N/A')
            score = item.get('sentiment_scores', {}).get('combined_score', 'N/A')
            date = item.get('created_at', '')[:10]
            table_data.append([str(idx), title, sentiment, str(score), date])
        
        table = Table(table_data, colWidths=[0.5*inch, 3*inch, 1*inch, 0.8*inch, 1*inch])
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#667eea')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        story.append(table)
        
    else:
        # Single analysis
        story.append(Paragraph("Analysis Details", heading_style))
        story.append(Spacer(1, 0.2*inch))
        
        # Title
        if analysis_data.get('title'):
            story.append(Paragraph(f"<b>Title:</b> {analysis_data['title']}", styles['Normal']))
            story.append(Spacer(1, 0.1*inch))
        
        # Sentiment
        sentiment = analysis_data.get('sentiment', 'N/A')
        story.append(Paragraph(f"<b>Sentiment:</b> {sentiment.upper()}", styles['Normal']))
        story.append(Spacer(1, 0.1*inch))
        
        # Scores
        scores = analysis_data.get('sentiment_scores', {})
        if scores:
            story.append(Paragraph(f"<b>Combined Score:</b> {scores.get('combined_score', 'N/A')}", styles['Normal']))
            story.append(Paragraph(f"<b>Confidence:</b> {scores.get('confidence', 'N/A')}%", styles['Normal']))
            story.append(Spacer(1, 0.2*inch))
        
        # Summary
        if analysis_data.get('summary'):
            story.append(Paragraph("<b>Summary:</b>", heading_style))
            story.append(Paragraph(analysis_data['summary'], styles['Normal']))
    
    # Build PDF
    doc.build(story)
    buffer.seek(0)
    return buffer

def generate_excel_report(analysis_data, user_info=None):
    """Generate Excel report from analysis data"""
    buffer = BytesIO()
    workbook = openpyxl.Workbook()
    sheet = workbook.active
    sheet.title = "Sentiment Analysis"
    
    # Header styling
    header_fill = PatternFill(start_color="667eea", end_color="667eea", fill_type="solid")
    header_font = Font(bold=True, color="FFFFFF", size=12)
    
    # Title
    sheet['A1'] = "NewsSense AI - Sentiment Analysis Report"
    sheet['A1'].font = Font(bold=True, size=16, color="667eea")
    sheet.merge_cells('A1:F1')
    
    # Report info
    row = 3
    sheet[f'A{row}'] = f"Generated: {datetime.now().strftime('%B %d, %Y %H:%M')}"
    if user_info:
        row += 1
        sheet[f'A{row}'] = f"User: {user_info.get('name', 'N/A')}"
    
    # Data headers
    row += 2
    headers = ['#', 'Title', 'Sentiment', 'Score', 'Confidence', 'Date']
    for col, header in enumerate(headers, 1):
        cell = sheet.cell(row=row, column=col, value=header)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal='center')
    
    # Data rows
    if isinstance(analysis_data, list):
        for idx, item in enumerate(analysis_data, 1):
            row += 1
            sheet.cell(row=row, column=1, value=idx)
            sheet.cell(row=row, column=2, value=item.get('title', 'Untitled'))
            sheet.cell(row=row, column=3, value=item.get('sentiment', 'N/A'))
            scores = item.get('sentiment_scores', {})
            sheet.cell(row=row, column=4, value=scores.get('combined_score', 'N/A'))
            sheet.cell(row=row, column=5, value=f"{scores.get('confidence', 'N/A')}%")
            sheet.cell(row=row, column=6, value=item.get('created_at', '')[:10])
    else:
        row += 1
        sheet.cell(row=row, column=1, value=1)
        sheet.cell(row=row, column=2, value=analysis_data.get('title', 'Untitled'))
        sheet.cell(row=row, column=3, value=analysis_data.get('sentiment', 'N/A'))
        scores = analysis_data.get('sentiment_scores', {})
        sheet.cell(row=row, column=4, value=scores.get('combined_score', 'N/A'))
        sheet.cell(row=row, column=5, value=f"{scores.get('confidence', 'N/A')}%")
        sheet.cell(row=row, column=6, value=analysis_data.get('created_at', '')[:10])
    
    # Auto-adjust column widths
    for column in sheet.columns:
        max_length = 0
        column = [cell for cell in column]
        for cell in column:
            try:
                if len(str(cell.value)) > max_length:
                    max_length = len(cell.value)
            except:
                pass
        adjusted_width = (max_length + 2)
        sheet.column_dimensions[column[0].column_letter].width = adjusted_width
    
    workbook.save(buffer)
    buffer.seek(0)
    return buffer

def generate_csv_report(analysis_data):
    """Generate CSV report from analysis data"""
    buffer = BytesIO()
    # Use text mode wrapper
    text_buffer = BytesIO()
    writer = csv.writer(text_buffer)
    
    # Headers
    writer.writerow(['#', 'Title', 'Sentiment', 'Score', 'Confidence', 'Date'])
    
    # Data
    if isinstance(analysis_data, list):
        for idx, item in enumerate(analysis_data, 1):
            scores = item.get('sentiment_scores', {})
            writer.writerow([
                idx,
                item.get('title', 'Untitled'),
                item.get('sentiment', 'N/A'),
                scores.get('combined_score', 'N/A'),
                f"{scores.get('confidence', 'N/A')}%",
                item.get('created_at', '')[:10]
            ])
    else:
        scores = analysis_data.get('sentiment_scores', {})
        writer.writerow([
            1,
            analysis_data.get('title', 'Untitled'),
            analysis_data.get('sentiment', 'N/A'),
            scores.get('combined_score', 'N/A'),
            f"{scores.get('confidence', 'N/A')}%",
            analysis_data.get('created_at', '')[:10]
        ])
    
    # Get the CSV content
    csv_content = text_buffer.getvalue()
    buffer.write(csv_content)
    buffer.seek(0)
    return buffer
