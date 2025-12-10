import base64
import os

def read_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

def read_binary_as_base64(path):
    with open(path, 'rb') as f:
        data = f.read()
        return base64.b64encode(data).decode('utf-8')

def main():
    base_dir = r"c:\00-Hao\TeamsUI"
    html_path = os.path.join(base_dir, "index.html")
    css_path = os.path.join(base_dir, "style.css")
    js_path = os.path.join(base_dir, "script.js")
    img_path = os.path.join(base_dir, "watsonx.png")

    html_content = read_file(html_path)
    css_content = read_file(css_path)
    js_content = read_file(js_path)
    
    # Get base64 image
    # Determine mime type (png)
    img_b64 = read_binary_as_base64(img_path)
    img_data_uri = f"data:image/png;base64,{img_b64}"

    # Replace CSS link with inline style
    css_tag = f"<style>\n{css_content}\n</style>"
    html_content = html_content.replace('<link rel="stylesheet" href="style.css">', css_tag)

    # Replace JS script tag with inline script
    js_tag = f"<script>\n{js_content}\n</script>"
    html_content = html_content.replace('<script src="script.js"></script>', js_tag)

    # Replace image references in HTML
    html_content = html_content.replace('src="watsonx.png"', f'src="{img_data_uri}"')

    # Replace image references in JS (which is now in html_content)
    # The JS uses '<img src="watsonx.png" alt="W">'
    # We need to be careful with quotes. The JS string uses double quotes for the src inside a template literal.
    # The replace above might have already caught it if it was exact match, but let's be sure.
    # HTML replacement: src="watsonx.png" -> src="data:..."
    # JS content was embedded. So if JS had `src="watsonx.png"`, it's now in html_content.
    # The replace method replaces ALL occurrences.
    # Let's verify what the JS had: `<img src="watsonx.png" alt="W">`
    # So `html_content.replace('src="watsonx.png"', ...)` should cover both the HTML <img> tags and the string in JS.

    # Write back to index.html (or a new file, but prompt implied "run one file" so replacing index is fine, or create new one)
    # I'll create `teams_simulation.html` to be safe and cleaner, then user can use that.
    output_path = os.path.join(base_dir, "teams_simulation.html")
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print(f"Successfully created {output_path}")

if __name__ == "__main__":
    main()
