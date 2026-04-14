interface Props {
  code: string | null;
}

const PLACEHOLDER = `<!doctype html>
<html>
<head>
<meta charset="UTF-8"/>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0a0a0f;
    font-family: "DM Sans", sans-serif;
    color: #7a7a9a;
  }
  .msg {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-align: center;
  }
  .icon { font-size: 2.5rem; opacity: 0.4; }
  p { font-size: 0.875rem; }
</style>
</head>
<body>
  <div class="msg">
    <div class="icon">✦</div>
    <p>Your generated preview will appear here.</p>
  </div>
</body>
</html>`;

export function LivePreview({ code }: Props) {
  return (
    <iframe
      srcDoc={code ?? PLACEHOLDER}
      sandbox="allow-scripts allow-modals"
      className="h-full w-full border-0"
      title="Live Preview"
    />
  );
}
