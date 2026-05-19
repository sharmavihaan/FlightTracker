import os
from docx import Document
from docx.shared import Inches
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER

# Blog content
title = "🛰️ Building 'FlightX': How we made a Super Cool Live Radar!"
intro = "Welcome to my very first blog post! Ever wondered how those cool maps at the airport work? Well, I decided to build one myself! In this project, I created a high-tech flight tracking app called FlightX. It looks like something straight out of a secret mission movie! 🕵️‍♂️✈️"
sections = [
    {
        "heading": "1. The Interceptor: How we search for flights 🔍",
        "text": "The heart of the app is our Flight Interceptor. Instead of a boring search bar, we made a glowing input field where you can type any flight number (like AA123). When you start searching, the app doesn't just 'wait'—it shows a pulsing radar signal!",
        "image": r"C:\Users\sharm\.gemini\antigravity\brain\9b5373db-a9ae-4268-b5ce-46b801080cfb\aviation_red_theme_hero_1773829011099.png"
    },
    {
        "heading": "2. High-Tech Design: 'Intense Red' 🔴",
        "text": "We didn't want a boring white screen. We went for a Deep Red and Carbon Black theme. We even added a 'Scanline' effect—a thin white line that moves across the screen constantly, just like a real radar monitor!",
        "image": r"C:\Users\sharm\.gemini\antigravity\brain\9b5373db-a9ae-4268-b5ce-46b801080cfb\flight_card_hover_animation_1773924864141.png"
    },
    {
        "heading": "3. The Star of the Show: The Live Map 🗺️",
        "text": "The absolute coolest part is our Live Radar Map. It shows active routes and tiny glowing planes moving along the lines in real-time!",
        "image": r"C:\Users\sharm\.gemini\antigravity\brain\9b5373db-a9ae-4268-b5ce-46b801080cfb\map_verification_final_1773935941406.png"
    }
]
conclusion = "Building FlightX taught me that coding isn't just about math—it's about design and storytelling. What should I build next? Let me know in the comments!"

# Create Word Doc
doc = Document()
doc.add_heading(title, 0)
doc.add_paragraph(intro)

for section in sections:
    doc.add_heading(section['heading'], level=1)
    doc.add_paragraph(section['text'])
    if os.path.exists(section['image']):
        try:
            doc.add_picture(section['image'], width=Inches(5))
        except:
             pass

doc.add_paragraph("\n" + conclusion)
doc.save("FlightX_Blog_Post.docx")

# Create PDF
pdf_path = "FlightX_Blog_Post.pdf"
doc_pdf = SimpleDocTemplate(pdf_path, pagesize=letter)
styles = getSampleStyleSheet()
story = []

# Styles
title_style = ParagraphStyle(name='Title', parent=styles['Heading1'], alignment=TA_CENTER, spaceAfter=20)
heading_style = styles['Heading2']
body_style = styles['Normal']

story.append(Paragraph(title, title_style))
story.append(Spacer(1, 12))
story.append(Paragraph(intro, body_style))
story.append(Spacer(1, 12))

for section in sections:
    story.append(Paragraph(section['heading'], heading_style))
    story.append(Spacer(1, 6))
    story.append(Paragraph(section['text'], body_style))
    story.append(Spacer(1, 12))
    if os.path.exists(section['image']):
        try:
            story.append(Image(section['image'], width=400, height=200))
        except:
            pass
    story.append(Spacer(1, 12))

story.append(Paragraph(conclusion, body_style))
doc_pdf.build(story)

print(f"Exported: {os.path.abspath('FlightX_Blog_Post.docx')}")
print(f"Exported: {os.path.abspath('FlightX_Blog_Post.pdf')}")
