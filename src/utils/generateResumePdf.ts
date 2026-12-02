import { jsPDF } from 'jspdf';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  SKILLS,
  PROJECTS,
  CERTIFICATIONS,
  LEARNING_GOALS,
} from '../data/portfolioData';

function sanitizeText(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '-');
}

export function buildResumePdf(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2; // 178mm
  let y = 17;

  // Color palette matching Atelier Scholastica
  const CHARCOAL: [number, number, number] = [41, 44, 39];    // #292C27
  const OLIVE: [number, number, number] = [53, 72, 59];       // #35483B
  const STONE: [number, number, number] = [112, 115, 106];    // #70736A
  const TERRACOTTA: [number, number, number] = [129, 83, 63]; // #81533F
  const RULE: [number, number, number] = [212, 212, 203];

  const addSectionHeader = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...TERRACOTTA);
    doc.text(sanitizeText(title.toUpperCase()), marginX, y);
    y += 1.8;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  // --- HEADER ---
  doc.setFont('times', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(...CHARCOAL);
  doc.text(sanitizeText(PERSONAL_INFO.name.toUpperCase()), marginX, y);
  y += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...OLIVE);
  doc.text(sanitizeText(PERSONAL_INFO.role), marginX, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...STONE);
  const contactLine = `${PERSONAL_INFO.location}  |  ${PERSONAL_INFO.email}  |  linkedin.com/in/rania-marium-t-58b254384`;
  doc.text(sanitizeText(contactLine), marginX, y);
  y += 3.2;

  doc.setDrawColor(...OLIVE);
  doc.setLineWidth(0.5);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 6.5;

  // --- EDUCATION ---
  addSectionHeader('Education');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...CHARCOAL);
  doc.text(sanitizeText(`${EDUCATION_DATA.institution}, Bengaluru`), marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...STONE);
  doc.text(sanitizeText(EDUCATION_DATA.duration), pageWidth - marginX, y, { align: 'right' });
  y += 4.2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...CHARCOAL);
  doc.text(sanitizeText(EDUCATION_DATA.degree), marginX, y);
  y += 4.0;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(...OLIVE);
  doc.text(sanitizeText(`${EDUCATION_DATA.school}  |  Specialization: ${EDUCATION_DATA.specialization}`), marginX, y);
  y += 4.4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...STONE);
  const courseworkList = EDUCATION_DATA.coursework.map((c) => c.title).join(', ');
  const courseworkLines = doc.splitTextToSize(sanitizeText(`Coursework: ${courseworkList}.`), contentWidth);
  doc.text(courseworkLines, marginX, y);
  y += courseworkLines.length * 3.7;

  const studioLine = `Studio Course: ${EDUCATION_DATA.studioCourse.title}, ${EDUCATION_DATA.studioCourse.offeredBy}.`;
  const studioLines = doc.splitTextToSize(sanitizeText(studioLine), contentWidth);
  doc.text(studioLines, marginX, y);
  y += studioLines.length * 3.7 + 3.2;

  // --- TECHNICAL SKILLS ---
  addSectionHeader('Technical Skills');

  const categories: Array<'Languages' | 'Frameworks & Web' | 'Tools & Environment'> = [
    'Languages',
    'Frameworks & Web',
    'Tools & Environment',
  ];

  for (const cat of categories) {
    const items = SKILLS.filter((s) => s.category === cat).map((s) => s.name).join(', ');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...CHARCOAL);
    doc.text(`${cat}:`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...STONE);
    doc.text(sanitizeText(items), marginX + 37, y);
    y += 4.4;
  }
  y += 2.6;

  // --- FEATURED PROJECTS ---
  addSectionHeader('Featured Projects');

  for (const project of PROJECTS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...CHARCOAL);
    const titleText = sanitizeText(project.title);
    doc.text(titleText, marginX, y);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(...OLIVE);
    const stackText = sanitizeText(project.techStack.join(', '));
    doc.text(stackText, pageWidth - marginX, y, { align: 'right' });
    y += 3.9;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...STONE);
    const descLines = doc.splitTextToSize(sanitizeText(`- ${project.description}`), contentWidth - 2);
    doc.text(descLines, marginX + 2, y);
    y += descLines.length * 3.6 + 2.2;
  }
  y += 1.2;

  // --- CERTIFICATIONS & HACKATHONS ---
  addSectionHeader('Certifications & Hackathons');

  for (const cert of CERTIFICATIONS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...CHARCOAL);
    doc.text(sanitizeText(cert.title), marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...STONE);
    doc.text(sanitizeText(cert.issuer), pageWidth - marginX, y, { align: 'right' });
    y += 3.8;

    const certLines = doc.splitTextToSize(sanitizeText(`- ${cert.description}`), contentWidth - 2);
    doc.text(certLines, marginX + 2, y);
    y += certLines.length * 3.6 + 2.2;
  }
  y += 1.2;

  // --- LEARNING GOALS ---
  addSectionHeader('Learning Goals & Technical Focus');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...STONE);
  const goalsSummary = LEARNING_GOALS.map((g) => `${g.title} (${g.target})`).join('; ') + '.';
  const goalLines = doc.splitTextToSize(sanitizeText(goalsSummary), contentWidth);
  doc.text(goalLines, marginX, y);

  return doc;
}

export function downloadResumePdf(): void {
  const doc = buildResumePdf();
  doc.save('Rania_Marium_T_Resume.pdf');
}
