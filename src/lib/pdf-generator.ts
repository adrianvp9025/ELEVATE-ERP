import jsPDF from 'jspdf';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { ReporteTecnico, Cliente, User, Equipo, SignatureData, FacialValidationData } from './types';

// Simple placeholder for a logo
const logoPlaceholder = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAAAyCAYAAACqNX6+AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAIoSURBVHhe7Zq/SxxRFMfPjJCYoKKg4AcUxcL+AykEtChYUwsrCws7q9hKFEFjC0UEwX/QKBbBysLCRxZp/1EHgyDRwFvce+52d3d3b7548OG+e+4799x7z71LhBAAAgGg8Xh4uG21WlWv11fpdLq95SgklUqdTqfjtrZz2u/3T6lUqsP5QjQajVz5vflut3u22+0pPp/PlUql3O3t7ZMRDAaLtq5s2u/3z+v1+h2FQiF1e3t722az+bLdbs/VajWl3+/f0Wg0h0Ihw1MxxmAwyFgkEgmZTCZlMpn0xIkTAQEB1hV/fX29w+FwKDwex2RUtMvluNvtloIgCIqEQiG73W5Z0zTNZrPBYDAoFApFoVDIZDL9vCHJSqWyhOu4VCr1fD7P4/Eol8vVajVXVlZUVlZWUFpaur6+vvr27du3w8PDs082gCiK6Lp+2e/3T3Ec/+abbz799NNPpVKpYDBYpVK5atWq1atXr6ipqTl//vz5yZMnMzMzs5TSlClTpk6dOl1dXf1hU+kURSGEEMLz+RQKhTyey+WCIAiCIMdx3/322+/FixcvXrxYlmVZVlGUZVmW5XneeZ7nZVVVdd0gCGEYhmEYhiAIhmGaptu2bdu2bdu2bVvXdd0gCKIoyzAMVVVpmqaZpmmKAlAUBVEUhWEYhiAIus6yrOd5Xdf1Xdet27ZtW1XVEASdTufS6/V+j7WzH83j8SgWi/V+v+/o6Kj7+/v/A50f3J8aD/7MAAAAAElFTkSuQmCC';


export const generateReportPdf = (
    report: ReporteTecnico,
    client: Cliente | undefined,
    technician: User | undefined,
    equipment: Equipo | undefined
) => {
    const doc = new jsPDF();
    const pageHeight = doc.internal.pageSize.height;
    const pageWidth = doc.internal.pageSize.width;
    const margin = 15;
    let yPos = margin;

    // --- HEADER ---
    doc.addImage(logoPlaceholder, 'PNG', margin, yPos, 30, 15);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('Reporte de Servicio Técnico', pageWidth - margin, yPos + 10, { align: 'right' });
    yPos += 25;
    doc.setLineWidth(0.5);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 10;

    // --- METADATA ---
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('ID Reporte:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(report.id.toUpperCase(), margin + 35, yPos);

    doc.setFont('helvetica', 'bold');
    doc.text('Fecha Creación:', pageWidth / 2, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(format(parseISO(report.fechaCreacion), "PPP", { locale: es }), pageWidth / 2 + 35, yPos);
    yPos += 7;

    doc.setFont('helvetica', 'bold');
    doc.text('Cliente:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(client?.nombre || 'N/A', margin + 35, yPos);

    doc.setFont('helvetica', 'bold');
    doc.text('Equipo:', pageWidth / 2, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(equipment?.nombre || 'N/A', pageWidth / 2 + 35, yPos);
    yPos += 7;

    doc.setFont('helvetica', 'bold');
    doc.text('Técnico:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(technician?.nombre || 'N/A', margin + 35, yPos);

    doc.setFont('helvetica', 'bold');
    doc.text('Ubicación:', pageWidth / 2, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(equipment?.ubicacion || 'N/A', pageWidth / 2 + 35, yPos);

    yPos += 15;

    // --- BODY SECTIONS ---
    const addSection = (title: string, content: string | null | undefined) => {
        if (!content) return;
        if (yPos > pageHeight - 60) { // check for new page
            doc.addPage();
            yPos = margin;
        }
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(title, margin, yPos);
        yPos += 8;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const splitContent = doc.splitTextToSize(content, pageWidth - (margin * 2));
        doc.text(splitContent, margin, yPos);
        yPos += (splitContent.length * 5) + 10;
    };
    
    addSection('Resumen del Servicio (IA)', report.resumenIA);
    addSection('Descripción Técnica Detallada', report.descripcion);
    addSection('Observaciones y Recomendaciones', report.observaciones);

    // --- VALIDATIONS ---
    if (yPos > pageHeight - 80) { // Check space for signatures
        doc.addPage();
        yPos = margin;
    }
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Validaciones de Conformidad', margin, yPos);
    yPos += 10;
    
    const validationBoxWidth = 80;
    let validationX = margin;

    const addValidation = (
        signatureData: SignatureData | undefined, 
        facialData: FacialValidationData | undefined,
        name: string, 
        role: string
    ) => {
        if (!signatureData && !facialData) return;

        if(validationX + validationBoxWidth > pageWidth - margin) {
            validationX = margin;
            yPos += 50; // New row for validations
        }
        
        doc.setFontSize(8);

        if (signatureData) {
            doc.addImage(signatureData.signatureUrl, 'PNG', validationX + 5, yPos + 5, validationBoxWidth - 10, 20);
            doc.line(validationX, yPos + 30, validationX + validationBoxWidth, yPos + 30);
        } else if (facialData) {
            try {
              doc.addImage(facialData.imageUrl, 'PNG', validationX + (validationBoxWidth - 25)/2, yPos, 25, 25);
            } catch (e) {
                console.error("Error adding facial image to PDF:", e);
                doc.text("Error al cargar imagen", validationX + 15, yPos + 15);
            }
            doc.setFont('helvetica', 'italic');
            doc.text("Validado por reconocimiento facial", validationX + validationBoxWidth / 2, yPos + 30, { align: 'center' });
            doc.setFont('helvetica', 'normal');
        }
        
        const data = signatureData || facialData;

        doc.text(name, validationX + validationBoxWidth / 2, yPos + 35, {align: 'center'});
        doc.text(role, validationX + validationBoxWidth / 2, yPos + 39, {align: 'center'});
        if (data?.timestamp) {
            doc.text(format(parseISO(data.timestamp), "P, pp", { locale: es }), validationX + validationBoxWidth / 2, yPos + 43, {align: 'center'});
        }

        if (data?.geolocation) {
            const locationText = `GPS: ${data.geolocation.lat.toFixed(4)}, ${data.geolocation.lng.toFixed(4)}`;
            doc.setFontSize(7);
            doc.setTextColor('#64748b'); // gray-500
            doc.text(locationText, validationX + validationBoxWidth / 2, yPos + 47, { align: 'center' });
            doc.setTextColor('#000000');
        }

        validationX += validationBoxWidth + 10;
    };
    
    addValidation(report.firmaTecnico, report.tecnicoFacialValidation, technician?.nombre || 'Técnico', 'Técnico Responsable');
    addValidation(report.firmaCliente, report.clienteFacialValidation, client?.contactoPrincipal || 'Cliente', 'Recibido a Conformidad');

    doc.save(`Reporte-${report.id.toUpperCase()}.pdf`);
};
