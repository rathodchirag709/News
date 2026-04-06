import jsPDF from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

// ==================== CSV EXPORT ====================
export const exportToCSV = (data, filename = 'news-sentiment-analysis') => {
  try {
    // Convert data to array if single object
    const dataArray = Array.isArray(data) ? data : [data];
    
    const csv = Papa.unparse(dataArray, {
      quotes: true,
      delimiter: ',',
      header: true
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return { success: true, message: 'CSV exported successfully!' };
  } catch (error) {
    console.error('CSV Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== EXCEL EXPORT ====================
export const exportToExcel = (data, filename = 'news-sentiment-analysis') => {
  try {
    const dataArray = Array.isArray(data) ? data : [data];
    
    // Create worksheet
    const worksheet = XLSX. utils.json_to_sheet(dataArray);
    
    // Set column widths
    const columnWidths = [
      { wch: 40 }, // Title
      { wch:  15 }, // Sentiment
      { wch: 12 }, // Score
      { wch: 15 }, // Category
      { wch: 12 }, // Language
      { wch: 15 }, // Date
    ];
    worksheet['!cols'] = columnWidths;
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Analysis');
    
    // Add metadata sheet
    const metadata = [{
      'Report Generated': new Date().toLocaleString(),
      'Total Records': dataArray.length,
      'Exported By': 'NewsSense AI'
    }];
    const metaSheet = XLSX.utils.json_to_sheet(metadata);
    XLSX.utils.book_append_sheet(workbook, metaSheet, 'Metadata');
    
    // Save file
    XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
    
    return { success: true, message: 'Excel exported successfully!' };
  } catch (error) {
    console.error('Excel Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== JSON EXPORT ====================
export const exportToJSON = (data, filename = 'news-sentiment-analysis') => {
  try {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL. createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.json`;
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return { success: true, message:  'JSON exported successfully!' };
  } catch (error) {
    console.error('JSON Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== BULK PDF EXPORT ====================
export const exportToPDF = (data, filename = 'news-sentiment-analysis') => {
  try {
    const dataArray = Array.isArray(data) ? data : [data];
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(102, 126, 234);
    doc.rect(0, 0, 210, 45, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('News Sentiment Analysis Report', 14, 20);
    
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);
    doc.text(`Total Entries: ${dataArray.length}`, 14, 36);
    
    // Prepare table data
    const tableData = dataArray.map((item, index) => [
      index + 1,
      (item.title || 'N/A').substring(0, 50) + (item.title?. length > 50 ? '.. .' : ''),
      item.sentiment || 'N/A',
      item.confidence ?  `${(item.confidence * 100).toFixed(1)}%` : 
      item.score ? `${(item.score * 100).toFixed(1)}%` : 'N/A',
      item. category || item.language || 'N/A',
      item.date || new Date().toLocaleDateString()
    ]);
    
    // Add table
    doc.autoTable({
      head: [['#', 'Title', 'Sentiment', 'Confidence', 'Category', 'Date']],
      body: tableData,
      startY: 50,
      styles: {
        fontSize: 9,
        cellPadding:  3,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: [102, 126, 234],
        textColor: 255,
        fontStyle: 'bold',
        halign: 'center',
      },
      alternateRowStyles:  {
        fillColor: [245, 247, 250],
      },
      columnStyles: {
        0: { cellWidth:  10, halign: 'center' },
        1: { cellWidth:  70 },
        2: { cellWidth: 25, halign: 'center' },
        3: { cellWidth:  25, halign: 'center' },
        4: { cellWidth: 30, halign: 'center' },
        5: { cellWidth: 25, halign: 'center' },
      },
    });
    
    // Add summary statistics
    const finalY = doc.lastAutoTable. finalY + 10;
    if (finalY < doc.internal.pageSize.getHeight() - 40) {
      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text('Summary Statistics', 14, finalY);
      
      const positive = dataArray.filter(d => d.sentiment === 'positive').length;
      const negative = dataArray.filter(d => d.sentiment === 'negative').length;
      const neutral = dataArray.filter(d => d.sentiment === 'neutral').length;
      
      doc.setFontSize(10);
      doc.text(`Positive: ${positive} (${((positive/dataArray.length)*100).toFixed(1)}%)`, 14, finalY + 8);
      doc.text(`Negative: ${negative} (${((negative/dataArray.length)*100).toFixed(1)}%)`, 14, finalY + 15);
      doc.text(`Neutral: ${neutral} (${((neutral/dataArray.length)*100).toFixed(1)}%)`, 14, finalY + 22);
    }
    
    // Add footer to all pages
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      
      // Page number
      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.getWidth() / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: 'center' }
      );
      
      // Company name
      doc.text(
        'NewsSense AI © 2026',
        14,
        doc.internal.pageSize.getHeight() - 10
      );
    }
    
    // Save PDF
    doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
    
    return { success: true, message:  'PDF exported successfully!' };
  } catch (error) {
    console.error('PDF Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== SINGLE ITEM DETAILED PDF ====================
export const exportSingleItemToPDF = (item, filename = 'analysis-report') => {
  try {
    const doc = new jsPDF();
    
    // Header with gradient effect
    doc.setFillColor(102, 126, 234);
    doc.rect(0, 0, 210, 50, 'F');
    
    // Decorative elements
    doc.setFillColor(118, 75, 162);
    doc.circle(190, 15, 10, 'F');
    doc.setFillColor(255, 255, 255, 0.2);
    doc.circle(200, 40, 8, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(26);
    doc.text('Sentiment Analysis Report', 14, 22);
    
    doc.setFontSize(11);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 35);
    doc.text(`Report ID: ${item.id || Math.random().toString(36).substr(2, 9).toUpperCase()}`, 14, 42);
    
    let yPosition = 65;
    
    // Title Section
    doc.setTextColor(0);
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(14, yPosition - 5, 182, 20, 3, 3, 'F');
    
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Analysis Details', 20, yPosition + 5);
    yPosition += 25;
    
    // Title
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(102, 126, 234);
    doc.text('Title:', 20, yPosition);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(0);
    const splitTitle = doc.splitTextToSize(item. title || 'N/A', 170);
    doc.text(splitTitle, 20, yPosition + 6);
    yPosition += (splitTitle.length * 6) + 12;
    
    // Sentiment Box
    const sentimentColors = {
      positive: { bg: [67, 233, 123], text: 'Positive ✓' },
      negative: { bg: [250, 112, 154], text: 'Negative ✗' },
      neutral:  { bg: [254, 202, 87], text: 'Neutral ≈' }
    };
    
    const sentimentInfo = sentimentColors[item.sentiment?. toLowerCase()] || 
                         { bg: [150, 150, 150], text: 'Unknown' };
    
    doc. setFillColor(... sentimentInfo.bg);
    doc.roundedRect(20, yPosition - 2, 60, 12, 2, 2, 'F');
    doc.setTextColor(255);
    doc.setFont(undefined, 'bold');
    doc.setFontSize(11);
    doc.text(sentimentInfo.text, 25, yPosition + 6);
    
    // Confidence Score
    doc.setFillColor(102, 126, 234);
    doc.roundedRect(90, yPosition - 2, 70, 12, 2, 2, 'F');
    doc.setTextColor(255);
    const confidence = item.confidence || item.score || 0;
    doc.text(`Confidence: ${(confidence * 100).toFixed(1)}%`, 95, yPosition + 6);
    
    yPosition += 20;
    doc.setTextColor(0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(11);
    
    // Details Grid
    const details = [
      { label: 'Category', value: item.category || 'N/A' },
      { label: 'Language', value: item.language || 'N/A' },
      { label: 'Date', value: `${item.date || 'N/A'} ${item.time || ''}`.trim() },
      { label: 'Word Count', value: `${item.wordCount || item.content?. split(' ').length || 'N/A'} words` },
      { label: 'Source', value: item.source || 'Direct Input' }
    ];
    
    details.forEach((detail, index) => {
      if (index % 2 === 0 && index > 0) yPosition += 8;
      
      const xPos = index % 2 === 0 ? 20 : 110;
      doc.setFont(undefined, 'bold');
      doc.text(`${detail.label}:`, xPos, yPosition);
      doc.setFont(undefined, 'normal');
      doc.text(detail.value, xPos + 30, yPosition);
      
      if (index % 2 === 1) yPosition += 8;
    });
    
    yPosition += 15;
    
    // Keywords Section
    if (item.keywords && item.keywords.length > 0) {
      doc.setFillColor(245, 247, 250);
      doc.roundedRect(14, yPosition - 5, 182, 12, 3, 3, 'F');
      
      doc.setFont(undefined, 'bold');
      doc.setFontSize(13);
      doc.setTextColor(102, 126, 234);
      doc.text('Keywords', 20, yPosition + 2);
      yPosition += 15;
      
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      doc.setTextColor(0);
      
      const keywords = Array.isArray(item.keywords) 
        ? item.keywords.map(k => typeof k === 'string' ? k : k.word || k.text).join(', ')
        : item.keywords;
      
      const splitKeywords = doc.splitTextToSize(keywords, 175);
      doc.text(splitKeywords, 20, yPosition);
      yPosition += (splitKeywords.length * 5) + 15;
    }
    
    // Content Section (if available)
    if (item.content && yPosition < doc.internal.pageSize.getHeight() - 60) {
      doc.setFillColor(245, 247, 250);
      doc.roundedRect(14, yPosition - 5, 182, 12, 3, 3, 'F');
      
      doc.setFont(undefined, 'bold');
      doc.setFontSize(13);
      doc.setTextColor(102, 126, 234);
      doc.text('Content Preview', 20, yPosition + 2);
      yPosition += 15;
      
      doc. setFont(undefined, 'normal');
      doc.setFontSize(9);
      doc.setTextColor(60);
      
      const contentPreview = item.content.substring(0, 500) + (item.content.length > 500 ? '...' : '');
      const splitContent = doc.splitTextToSize(contentPreview, 175);
      const maxLines = Math.floor((doc.internal.pageSize.getHeight() - yPosition - 30) / 5);
      const limitedContent = splitContent.slice(0, maxLines);
      
      doc.text(limitedContent, 20, yPosition);
      yPosition += (limitedContent.length * 5) + 10;
    }
    
    // Footer
    doc.setDrawColor(102, 126, 234);
    doc.setLineWidth(0.5);
    doc.line(14, doc.internal.pageSize.getHeight() - 25, 196, doc.internal.pageSize. getHeight() - 25);
    
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      'Generated by NewsSense AI - Advanced News Sentiment Analysis Platform',
      105,
      doc.internal.pageSize.getHeight() - 15,
      { align: 'center' }
    );
    
    doc.setFontSize(7);
    doc.text(
      'This report is confidential and intended solely for the use of the individual or entity to whom it is addressed.',
      105,
      doc. internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
    
    // Save
    const cleanFilename = filename.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    doc.save(`${cleanFilename}_${item.id || 'report'}_${new Date().toISOString().split('T')[0]}.pdf`);
    
    return { success: true, message: 'Detailed PDF exported successfully!' };
  } catch (error) {
    console.error('Single PDF Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== ANALYTICS SUMMARY PDF ====================
export const exportAnalyticsToPDF = (analyticsData, filename = 'analytics-summary') => {
  try {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(102, 126, 234);
    doc.rect(0, 0, 210, 55, 'F');
    
    // Decorative circles
    doc.setFillColor(255, 255, 255, 0.2);
    doc.circle(190, 20, 15, 'F');
    doc.circle(200, 45, 10, 'F');
    doc.circle(180, 40, 8, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.text('Analytics Summary', 14, 25);
    
    doc.setFontSize(12);
    doc.text(`Period: ${analyticsData.period || 'Last 7 Days'}`, 14, 38);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 46);
    
    let yPosition = 70;
    
    // Key Metrics Section
    doc.setTextColor(0);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('📊 Key Performance Metrics', 14, yPosition);
    yPosition += 10;
    
    const metrics = [
      ['Total Articles Analyzed', (analyticsData.totalArticles || 0).toLocaleString()],
      ['Average Sentiment Score', `${analyticsData.avgSentiment || '0'}%`],
      ['Processing Accuracy', `${analyticsData.accuracy || '95. 2'}%`],
      ['Average Processing Time', `${analyticsData.avgSpeed || '1.2'}s`],
      ['Languages Supported', analyticsData.languages || '5+']
    ];
    
    doc.autoTable({
      body: metrics,
      startY: yPosition,
      theme: 'plain',
      styles: { 
        fontSize: 11,
        cellPadding:  5,
      },
      columnStyles: {
        0: { 
          fontStyle: 'bold',
          cellWidth: 90,
          textColor: [60, 60, 60]
        },
        1: { 
          cellWidth: 90,
          halign: 'right',
          fontStyle: 'bold',
          textColor: [102, 126, 234]
        }
      },
      didDrawCell: (data) => {
        if (data.column.index === 0) {
          doc.setDrawColor(230, 230, 230);
          doc.line(
            data.cell.x,
            data.cell.y + data.cell.height,
            data.cell.x + data.table.width,
            data.cell.y + data.cell.height
          );
        }
      }
    });
    
    yPosition = doc.lastAutoTable.finalY + 20;
    
    // Sentiment Distribution
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('😊 Sentiment Distribution', 14, yPosition);
    yPosition += 10;
    
    const total = (analyticsData.positiveCount || 0) + 
                 (analyticsData. negativeCount || 0) + 
                 (analyticsData.neutralCount || 0);
    
    const sentimentData = [
      [
        'Positive 😊',
        analyticsData.positiveCount || '0',
        `${analyticsData.positivePercent || ((analyticsData.positiveCount/total)*100).toFixed(1) || '0'}%`
      ],
      [
        'Negative 😞',
        analyticsData.negativeCount || '0',
        `${analyticsData.negativePercent || ((analyticsData. negativeCount/total)*100).toFixed(1) || '0'}%`
      ],
      [
        'Neutral 😐',
        analyticsData. neutralCount || '0',
        `${analyticsData.neutralPercent || ((analyticsData.neutralCount/total)*100).toFixed(1) || '0'}%`
      ]
    ];
    
    doc.autoTable({
      head: [['Sentiment Type', 'Count', 'Percentage']],
      body: sentimentData,
      startY:  yPosition,
      theme: 'grid',
      headStyles: {
        fillColor: [102, 126, 234],
        fontSize: 12,
        fontStyle: 'bold',
        halign: 'center',
      },
      styles: {
        fontSize: 11,
        cellPadding: 6,
      },
      columnStyles: {
        0: { cellWidth: 70 },
        1: { halign: 'center', cellWidth: 60 },
        2: { halign:  'center', cellWidth: 60, fontStyle: 'bold' }
      },
      didParseCell: (data) => {
        if (data.row. index >= 0 && data.column.index === 0) {
          const colors = {
            0: [67, 233, 123, 0.2],
            1: [250, 112, 154, 0.2],
            2: [254, 202, 87, 0.2]
          };
          if (colors[data.row.index]) {
            data.cell.styles.fillColor = colors[data. row.index];
          }
        }
      }
    });
    
    yPosition = doc.lastAutoTable.finalY + 20;
    
    // Top Keywords (if available)
    if (analyticsData.topKeywords && analyticsData.topKeywords.length > 0) {
      if (yPosition > doc.internal.pageSize.getHeight() - 60) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.text('🔑 Top Keywords', 14, yPosition);
      yPosition += 10;
      
      const keywordData = analyticsData.topKeywords.slice(0, 10).map((kw, idx) => [
        `#${idx + 1}`,
        kw.word || kw,
        kw.count || kw.frequency || '-',
        kw.sentiment || '-'
      ]);
      
      doc.autoTable({
        head: [['Rank', 'Keyword', 'Frequency', 'Sentiment']],
        body: keywordData,
        startY: yPosition,
        theme: 'striped',
        headStyles: {
          fillColor:  [118, 75, 162],
          fontSize: 11,
        },
        styles: {
          fontSize: 10,
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 20 },
          1: { cellWidth: 90 },
          2: { halign: 'center', cellWidth: 40 },
          3: { halign:  'center', cellWidth: 40 }
        }
      });
    }
    
    // Footer
    const pageHeight = doc.internal.pageSize. getHeight();
    doc.setDrawColor(102, 126, 234);
    doc.setLineWidth(0.5);
    doc.line(14, pageHeight - 25, 196, pageHeight - 25);
    
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      'NewsSense AI © 2026 - Advanced News Sentiment Analysis Platform',
      105,
      pageHeight - 15,
      { align: 'center' }
    );
    
    doc.setFontSize(7);
    doc.text(
      `Report ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()} | Confidential`,
      105,
      pageHeight - 10,
      { align: 'center' }
    );
    
    // Save
    doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
    
    return { success: true, message: 'Analytics PDF exported successfully!' };
  } catch (error) {
    console.error('Analytics PDF Export Error:', error);
    return { success: false, message: error.message };
  }
};

// ==================== EMAIL EXPORT ====================
export const sendReportByEmail = async (data, email, format = 'pdf') => {
  try {
    // This would typically call your backend API
    // For now, return a success message
    console.log(`Sending ${format} report to ${email}`, data);
    
    return { 
      success: true, 
      message: `Report will be sent to ${email} shortly! ` 
    };
  } catch (error) {
    console.error('Email Export Error:', error);
    return { success: false, message: error.message };
  }
};