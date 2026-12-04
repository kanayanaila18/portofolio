const PAGE_SIZE = 6;
const categoryButtons = [...document.querySelectorAll('[data-filter]')];
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const certificateGrid = document.getElementById('certificateGrid');
const certificateItems = [...certificateGrid.querySelectorAll('.certificate-item')];
const totalCount = document.getElementById('totalCount');
const emptyState = document.getElementById('emptyState');
const pageInfo = document.getElementById('pageInfo');
const prevPage = document.getElementById('prevPage');
const nextPage = document.getElementById('nextPage');
const pageNumbers = document.getElementById('pageNumbers');
let selectedCategory = 'All Certificates';
let currentPage = 1;

function getFilteredItems() {
  const term = searchInput.value.trim().toLowerCase();
  let items = certificateItems.filter(item => {
    const categoryMatch = selectedCategory === 'All Certificates' || item.dataset.category === selectedCategory;
    const searchableText = [item.dataset.title || '', item.innerText || '', item.dataset.category || '', item.dataset.issuer || ''].join(' ').toLowerCase();
    return categoryMatch && (!term || searchableText.includes(term));
  });
  if (sortSelect.value === 'az') items.sort((a, b) => (a.dataset.title || '').localeCompare(b.dataset.title || ''));
  return items;
}

function renderCertificates() {
  const filtered = getFilteredItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visibleItems = new Set(filtered.slice(start, start + PAGE_SIZE));
  certificateItems.forEach(item => { item.hidden = !visibleItems.has(item); });
  totalCount.textContent = filtered.length;
  emptyState.hidden = filtered.length !== 0;
  certificateGrid.hidden = filtered.length === 0;
  pageInfo.textContent = filtered.length ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} certificates` : 'Showing 0 certificates';
  prevPage.disabled = currentPage <= 1;
  nextPage.disabled = currentPage >= totalPages;
  pageNumbers.innerHTML = '';
  for (let page = 1; page <= totalPages; page++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `page-number ${page === currentPage ? 'active' : ''}`;
    button.textContent = page;
    button.setAttribute('aria-label', `Halaman ${page}`);
    button.addEventListener('click', () => { currentPage = page; renderCertificates(); });
    pageNumbers.appendChild(button);
  }
}

categoryButtons.forEach(button => button.addEventListener('click', () => {
  selectedCategory = button.dataset.filter;
  currentPage = 1;
  categoryButtons.forEach(item => item.classList.toggle('active', item === button));
  renderCertificates();
}));
searchInput.addEventListener('input', () => { currentPage = 1; renderCertificates(); });
sortSelect.addEventListener('change', () => { currentPage = 1; renderCertificates(); });
prevPage.addEventListener('click', () => { if (currentPage > 1) { currentPage--; renderCertificates(); } });
nextPage.addEventListener('click', () => { const pages = Math.max(1, Math.ceil(getFilteredItems().length / PAGE_SIZE)); if (currentPage < pages) { currentPage++; renderCertificates(); } });

// POPUP DETAIL: kartu Featured dan All Certificates sama-sama bisa ditekan.
const certificateModal = document.getElementById('certificateModal');
const closeModalButton = document.getElementById('closeModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalIssuer = document.getElementById('modalIssuer');
const modalDescription = document.getElementById('modalDescription');
const modalViewImage = document.getElementById('modalViewImage');

function openCertificateModal(card) {
  const title = card.dataset.title || card.querySelector('h3')?.textContent.trim() || 'Certificate';
  const category = card.dataset.displayCategory || card.dataset.category || 'Certificate';
  const issuer = card.dataset.issuer || card.querySelector('.certificate-meta p, .featured-info p')?.textContent.trim() || '';
  const description = card.dataset.description || 'Informasi sertifikat belum ditambahkan.';
  const image = card.dataset.image || card.querySelector('img')?.getAttribute('src') || '';
  modalTitle.textContent = title;
  modalCategory.textContent = category;
  modalIssuer.textContent = issuer ? `Issued by ${issuer}` : '';
  modalDescription.textContent = description;
  modalImage.src = image;
  modalImage.alt = title;
  modalViewImage.href = image;
  certificateModal.classList.add('show');
  certificateModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeModalButton.focus();
}
function closeCertificateModal() {
  certificateModal.classList.remove('show');
  certificateModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.addEventListener('click', event => {
  const card = event.target.closest('.certificate-detail-trigger');
  if (card) openCertificateModal(card);
  if (event.target.closest('[data-close-modal]') || event.target.closest('#closeModal')) closeCertificateModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && certificateModal.classList.contains('show')) closeCertificateModal();
  if ((event.key === 'Enter' || event.key === ' ') && document.activeElement?.classList.contains('certificate-detail-trigger')) {
    event.preventDefault(); openCertificateModal(document.activeElement);
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
renderCertificates();
