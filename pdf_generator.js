export async function generate_pdf() {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        doc.setFillColor(10, 10, 12);
        doc.rect(0, 0, 210, 297, 'F');
        
        doc.setTextColor(212, 175, 55); 
        doc.setFontSize(26);
        doc.setFont("helvetica", "bold");
        doc.text("Take N Taste", 105, 30, { align: "center" });
        
        doc.setTextColor(200, 200, 200);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text("322, Grand Trunk Rd, Belur, Bally, Howrah, West Bengal 711202", 105, 40, { align: "center" });
        doc.text("Phone: +91 97486 61857", 105, 46, { align: "center" });
        
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.5);
        doc.line(20, 52, 190, 52);

        const response = await fetch('menu_data.json');
        const menuData = await response.json();
        
        let y = 65;
        
        menuData.forEach(category => {
            if (y > 260) {
                doc.addPage();
                doc.setFillColor(10, 10, 12);
                doc.rect(0, 0, 210, 297, 'F');
                y = 30;
            }
            
            doc.setTextColor(212, 175, 55);
            doc.setFontSize(16);
            doc.setFont("helvetica", "bold");
            doc.text(category.category, 20, y);
            y += 8;
            
            doc.setTextColor(230, 230, 230);
            doc.setFontSize(12);
            doc.setFont("helvetica", "normal");
            
            category.items.forEach(item => {
                if (y > 275) {
                    doc.addPage();
                    doc.setFillColor(10, 10, 12);
                    doc.rect(0, 0, 210, 297, 'F');
                    y = 30;
                }
                const specialMark = item.special ? " (*)" : "";
                doc.text(item.name + specialMark, 20, y);
                doc.text("Rs. " + item.price, 190, y, { align: "right" });
                
                doc.setDrawColor(50, 50, 50);
                doc.setLineWidth(0.1);
                doc.line(20, y + 2, 190, y + 2);
                
                y += 8;
            });
            
            y += 8;
        });
        
        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.text("(*) Chef's Special", 20, y + 5);
        
        doc.save("Take-N-Taste-Full-Menu.pdf");
    } catch (err) {
        console.error("PDF generation failed", err);
        alert("Failed to generate PDF. Please try again later.");
    }
}
