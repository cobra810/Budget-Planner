"""Draws simple black-and-white wireframes for the README.
Rysuje proste czarno-biale wireframe'y do README.
Run: python _make_wireframes.py
"""
from PIL import Image, ImageDraw

GREY = (120, 120, 120)
LINE = (60, 60, 60)
BORDER = (40, 40, 40)


def box(d, xy, label, fill=None):
    d.rectangle(xy, outline=BORDER, width=2, fill=fill)
    if label:
        d.text((xy[0] + 8, xy[1] + 6), label, fill=BORDER)


def line(d, x, y, w):
    d.line((x, y, x + w, y), fill=GREY, width=3)


def desktop():
    W, H = 1100, 780
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    # navbar
    box(d, (20, 20, W - 20, 70), "Budget Planner      EN | PL | theme | How to use")
    # category switch
    box(d, (20, 80, W - 20, 130), "Personal      Business      Investments        Monitor | Enforce")

    # left column
    box(d, (20, 145, 560, 760), "BUDGET")
    box(d, (40, 190, 540, 235), "ADD A NEW ENTRY        >")
    box(d, (40, 245, 540, 330), "INCOME        >   (list)")
    box(d, (40, 340, 540, 425), "SPENDING      >   (list)")
    box(d, (40, 435, 540, 720), "RESULT        >   totals / limit")
    for y in range(475, 700, 30):
        line(d, 60, y, 460)

    # right column
    box(d, (580, 145, W - 20, 430), "IMPORTANT DATES   dates to remember  >")
    for y in range(210, 400, 35):
        line(d, 600, y, 460)
    box(d, (600, 395, 900, 420), "what + date + [Add date]")

    box(d, (580, 445, W - 20, 760), "NOTES   quick notes  >")
    for y in range(510, 680, 35):
        line(d, 600, y, 460)
    box(d, (600, 700, 820, 725), "note + [Add note]")

    # arrow: result note inside budget
    d.text((20, H - 16), "Desktop: budget on the left, dates and notes on the right.", fill=BORDER)
    img.save("wireframes/desktop.png")


def mobile():
    W, H = 400, 780
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    box(d, (16, 16, W - 16, 60), "Budget Planner")
    box(d, (16, 66, W - 16, 100), "Name [Home v]  + New  Delete")
    box(d, (16, 106, W - 16, 140), "EN | PL | theme | How to use")
    box(d, (16, 146, W - 16, 186), "Personal  Business  Investments")
    box(d, (16, 192, W - 16, 226), "Monitor | Enforce")

    # collapsible bars (dates and notes first)
    box(d, (16, 240, W - 16, 285), "IMPORTANT DATES          >")
    box(d, (16, 295, W - 16, 340), "NOTES                    >")
    box(d, (16, 350, W - 16, 395), "BUDGET                   >")

    d.text((16, H - 20), "Mobile: bars fold; dates and notes on top.", fill=BORDER)
    img.save("wireframes/mobile.png")


if __name__ == "__main__":
    import os
    os.makedirs("wireframes", exist_ok=True)
    desktop()
    mobile()
    print("Wireframes saved in wireframes/")
