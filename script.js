// Mobile Slide-Out Drawer
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');

function openDrawer() {
  mobileDrawer.classList.add('active');
  drawerOverlay.classList.add('active');
}

function closeDrawer() {
  mobileDrawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
}

hamburgerBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

document.querySelectorAll('.drawer-link').forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

// GD Goenka Style Accordion Dropdowns
document.querySelectorAll('.accordion-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const parent = btn.parentElement;
    parent.classList.toggle('open');
  });
});

// Gallery Tabs
function switchGalleryTab(tab) {
  const images = document.getElementById('galleryImages');
  const videos = document.getElementById('galleryVideos');
  const tabImages = document.getElementById('tabImages');
  const tabVideos = document.getElementById('tabVideos');

  if (tab === 'videos') {
    images.classList.add('hidden');
    videos.classList.remove('hidden');
    tabImages.classList.remove('active');
    tabVideos.classList.add('active');
  } else {
    videos.classList.add('hidden');
    images.classList.remove('hidden');
    tabVideos.classList.remove('active');
    tabImages.classList.add('active');
  }
}

// Admission Inquiry Form -> WhatsApp Integration
const inquiryForm = document.getElementById('inquiryForm');
const formSuccess = document.getElementById('formSuccess');

inquiryForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const studentName = document.getElementById('studentName').value.trim();
  const parentName = document.getElementById('parentName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const grade = document.getElementById('grade').value;
  const program = document.getElementById('program').value;
  const message = document.getElementById('message').value.trim();

  const whatsappText = encodeURIComponent(
    `*Admission Inquiry - Chanakya Global Academy*\n` +
    `Student Name: ${studentName}\n` +
    `Parent Name: ${parentName}\n` +
    `Mobile: ${phone}\n` +
    `Class: ${grade}\n` +
    `Facility: ${program}\n` +
    (message ? `Query: ${message}` : '')
  );

  const whatsappUrl = `https://wa.me/919006534382?text=${whatsappText}`;

  formSuccess.classList.remove('hidden');
  formSuccess.innerHTML = `
    <strong>Thank you, ${parentName}!</strong> Your inquiry for <strong>${studentName}</strong> is ready.<br/><br/>
    <a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn-gold" style="text-decoration:none;">
      Send Inquiry on WhatsApp (+91 90065 34382)
    </a>
  `;
});
