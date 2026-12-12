
    const sections = [
      {
        sectionTitleKey: "Viewers and integration",
        examples: [
          { url: "./element.html", title: "Web Component (<x-viewer>)", category: "Component", desc: "Embed DWG, DXF, PDF and 3D models with a single <x-viewer> tag." },
          { url: "./dwg_viewer.html", title: "DWG Viewer", category: "Local files", desc: "Open and view DWG/DXF/PDF files in the browser." },
          { url: "./dwg_json_viewer.html", title: "DWG/DXF JSON viewer", category: "Tool", desc: "Inspect parsed DWG/DXF structure as JSON." }
        ]
      },
      {
        sectionTitleKey: "3D & BimTiles",
        examples: [
        ]
      },
      {
        sectionTitleKey: "2D drawings",
        examples: [
          { url: "./dwg_0.html", title: "DWG · annotations and overlays", category: "DWG", desc: "Sample project in DWG format." },
          { url: "./dwg_1.html", title: "DWG · sample drawing A", category: "DWG", desc: "DWG file viewer demo." },
          { url: "./dwg_2.html", title: "DWG · sample drawing B", category: "DWG", desc: "DWG file viewer demo." },
          { url: "./dxf_0.html", title: "DXF · annotations and overlays", category: "DXF", desc: "Sample project in DXF format." },
          { url: "./dxf_1.html", title: "DXF · sample drawing A", category: "DXF", desc: "DXF file viewer demo." },
          { url: "./dxf_2.html", title: "DXF · sample drawing B", category: "DXF", desc: "DXF file viewer demo." },
          { url: "./pdf_1.html", title: "PDF · vector drawing", category: "PDF", desc: "Load and view PDF in the browser." }
        ]
      },
      {
        sectionTitleKey: "Editing and developer tools",
        examples: [
        ]
      }
    ];


const allExamples = sections.flatMap(section => section.examples);
const guides = { DWG: 'dwg', DXF: 'core-api', PDF: 'pdf', Compare: 'compare', Component: 'web-component', '3D': '3d', BimTiles: '3d', Builder: 'scene-editing', Editor: 'scene-editing', Tool: 'core-api', 'Local files': 'getting-started' };
let category = 'All';
const search = document.getElementById('example-search');
const filters = document.getElementById('example-filters');
for (const label of ['All', 'DWG', 'DXF', 'PDF', 'Component', 'Tool', 'Local files']) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tg-btn';
  button.textContent = label;
  button.setAttribute('aria-pressed', String(label === category));
  button.addEventListener('click', () => {
    category = label;
    for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
    renderExamples();
  });
  filters.appendChild(button);
}
function renderExampleCard(example) {
  const card = document.createElement('article');
  card.className = 'demo-example-card card';
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = example.category === 'Compare' ? 'Compare · local preview' : example.category;
  const title = document.createElement('h3');
  title.className = 'demo-example-card__title';
  const link = document.createElement('a');
  link.href = example.url;
  link.textContent = example.title;
  title.appendChild(link);
  const desc = document.createElement('p');
  desc.className = 'demo-example-card__desc';
  desc.textContent = example.desc;
  const doc = document.createElement('a');
  doc.className = 'demo-example-card__guide';
  doc.href = 'https://docs.thingraph.site/guide/' + guides[example.category];
  doc.textContent = 'Read the guide →';
  card.append(badge, title, desc, doc);
  return card;
}
function renderExamples() {
  const container = document.getElementById('example-sections');
  container.replaceChildren();
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const section of sections) {
    const examples = section.examples.filter(example => (category === 'All' || example.category === category) &&
      [example.title, example.category, example.desc].join(' ').toLowerCase().includes(query));
    if (!examples.length) continue;
    count += examples.length;
    const block = document.createElement('section');
    block.className = 'demo-examples__block demo-examples__block--with-title';
    const heading = document.createElement('h2');
    heading.className = 'demo-examples__section-title';
    heading.textContent = section.sectionTitleKey;
    const grid = document.createElement('div');
    grid.className = 'demo-examples__grid';
    for (const example of examples) grid.appendChild(renderExampleCard(example));
    block.append(heading, grid);
    container.appendChild(block);
  }
  document.getElementById('example-count').textContent = `${count} of ${allExamples.length} examples`;
  document.getElementById('example-empty').hidden = count > 0;
}
search.addEventListener('input', renderExamples);
renderExamples();
