from os import environ

from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4
from pypdf import PdfReader
import pdfplumber

font_path = environ.get("PROFILE_FONT_PATH", "/System/Library/Fonts/Supplemental/Arial Unicode.ttf")
pdfmetrics.registerFont(TTFont("ProfileFont", font_path))
output = "desktop/public/assets/ethan-profile.pdf"
document = SimpleDocTemplate(output, pagesize=A4, rightMargin=48, leftMargin=48, topMargin=44, bottomMargin=40, title="耿江山 Ethan - 个人资料", author="Ethan")
styles = {
    "label": ParagraphStyle("label", fontName="Helvetica", fontSize=9, textColor=HexColor("#766a7c"), leading=14, spaceAfter=14),
    "title": ParagraphStyle("title", fontName="ProfileFont", fontSize=28, textColor=HexColor("#1b0624"), leading=38, spaceAfter=12),
    "heading": ParagraphStyle("heading", fontName="ProfileFont", fontSize=14, textColor=HexColor("#1b0624"), leading=22, spaceBefore=17, spaceAfter=8),
    "body": ParagraphStyle("body", fontName="ProfileFont", fontSize=10, textColor=HexColor("#444444"), leading=17, spaceAfter=7),
    "small": ParagraphStyle("small", fontName="ProfileFont", fontSize=8, textColor=HexColor("#766a7c"), leading=13, spaceBefore=12),
}
story = []

def text(value, style="body"):
    story.append(Paragraph(value, styles[style]))

text("PERSONAL PROFILE / ETHAN", "label")
text("耿江山 · Ethan", "title")
text("AI 产品经理｜Agent 协作、互动影像与语音交互｜技术写作")
text("关于我", "heading")
text("我把产品问题做成能试用的原型，也记录 AI 工具如何被使用。目前关注多人共用 Agent 时的任务交接、AI 影像的分支叙事，以及如何用语音访谈保存家庭记忆。")
text("精选项目", "heading")
for title, description, repository in [
    ("忆谈", "陪长辈做语音访谈，把原声和往事整理成家庭回忆录。", "yitan"),
    ("SceneTurn", "在一个工作台编排、试玩和发布分支剧情。", "SceneTurn"),
    ("企业知识库中台", "跨知识库检索文档、方案和复盘，辅助内容生成。", "enterprise-knowledge-hub"),
    ("Cyberpunk Memory Stream", "通过滚动体验实时 3D 网页影像。", "cyberpunk-memory-stream"),
    ("无限画布", "在节点画布上连接参考图、生成素材和分镜。", "infinite-canvas"),
    ("个人会话工作台", "把对话整理成可交接的需求简报或文章初稿。", "conversation-workbench"),
]:
    text(f'<link href="https://github.com/Ethan3114/{repository}" color="#1b0624">{title}</link>：{description}')
text("技能与实践", "heading")
text("AI 工具：Dify 插件、Codex Skills、模型 API 接入。<br/>数据处理：Python、JSON、SQLite、数据规范化与指标核对。<br/>网页开发：TypeScript、JavaScript、React、HTML、CSS。<br/>实时 3D：Three.js、GLSL、粒子效果与滚动交互。<br/>工程验证：pytest、Playwright、GitHub Actions、GitHub Pages。")
text("交流与写作", "heading")
text('<link href="https://github.com/Ethan3114" color="#1b0624">GitHub：github.com/Ethan3114</link><br/><link href="https://www.woshipm.com/u/1690339" color="#1b0624">人人都是产品经理：江上算峰</link> · 微信公众号：江上算峰')
text("资料来源：本人 GitHub 公开资料与个人主页。整理日期：2026-11-28。", "small")
document.build(story)
reader = PdfReader(output)
assert len(reader.pages) == 1
content = reader.pages[0].extract_text()
assert "耿江山" in content and "Ethan3114" in content
with pdfplumber.open(output) as pdf:
    for character in pdf.pages[0].chars:
        assert character["x0"] >= 35 and character["x1"] <= A4[0] - 35
        assert character["top"] >= 25 and character["bottom"] < A4[1] - 25
print("个人资料 PDF：单页、文字内容和页面边界检查通过")
