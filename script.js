// Simple affiliate product site - put your affiliate link in product objects (buy)
const SITE_NAME = "SITE_NAME"; // replace with your final name
document.getElementById('site-name').textContent = SITE_NAME;
document.getElementById('site-name-footer').textContent = SITE_NAME;
document.getElementById('year').textContent = new Date().getFullYear();

const products = [
  // Example products — replace "buy" with your Daraz affiliate links
  {
    id:1,
    title:"Bluetooth Earphones - Best Sound",
    price:"2499",
    img:"https://via.placeholder.com/400x300?text=Earphones",
    category:"Electronics",
    buy:"https://example-affiliate-link-1"
  },
  {
    id:2,
    title:"Gaming Mouse - High DPI",
    price:"1999",
    img:"https://via.placeholder.com/400x300?text=Gaming+Mouse",
    category:"Gaming",
    buy:"https://example-affiliate-link-2"
  },
  {
    id:3,
    title:"Smart Watch - Budget",
    price:"3499",
    img:"https://via.placeholder.com/400x300?text=Smart+Watch",
    category:"Wearables",
    buy:"https://example-affiliate-link-3"
  },
  // add more products here...
];

// UI refs
const listEl = document.getElementById('product-list');
const searchEl = document.getElementById('search');
const categoryList = document.getElementById('category-list');
const pagination = document.getElementById('pagination');

let currentPage = 1;
const perPage = 9;
let filtered = products.slice();

// render categories
const categories = ["All", ...Array.from(new Set(products.map(p=>p.category)))];
categories.forEach(cat=>{
  const btn = document.createElement('button');
  btn.textContent = cat;
  btn.className = 'filter-btn';
  btn.onclick = ()=>{ applyCategory(cat) };
  categoryList.appendChild(btn);
});

function applyCategory(cat){
  currentPage = 1;
  if(cat === "All") filtered = products.slice();
  else filtered = products.filter(p=>p.category === cat);
  render();
}

// render products with pagination
function render(){
  listEl.innerHTML = '';
  const start = (currentPage-1)*perPage;
  const end = start + perPage;
  const pageItems = filtered.slice(start,end);
  if(pageItems.length===0) listEl.innerHTML = '<p style="padding:16px">No products found.</p>';
  pageItems.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <div class="price">Rs ${p.price}</div>
      <div class="affiliate">Affiliate link</div>
      <a class="buy" href="${p.buy}" target="_blank" rel="noopener">Buy on Daraz</a>
    `;
    listEl.appendChild(card);
  });
  renderPagination();
}

function renderPagination(){
  pagination.innerHTML = '';
  const pages = Math.ceil(filtered.length / perPage) || 1;
  for(let i=1;i<=pages;i++){
    const b = document.createElement('button');
    b.className='page-btn';
    b.textContent = i;
    if(i===currentPage) b.style.fontWeight='700';
    b.onclick=()=>{ currentPage=i; render(); }
    pagination.appendChild(b);
  }
}

// search
searchEl.addEventListener('input',()=>{
  const q = searchEl.value.trim().toLowerCase();
  currentPage = 1;
  if(!q) filtered = products.slice();
  else filtered = products.filter(p=> p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  render();
});

// initial render
render();
