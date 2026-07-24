/* ==========================================================================
   MANOJ VENKATESAN M - INTERACTIVE JAVASCRIPT LOGIC & AI WORKFLOW SIMULATOR
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('nav-links');
  const mobileToggle = document.getElementById('mobile-toggle');
  const contactForm = document.getElementById('contact-form');

  // Sticky Navbar Effect & Active Link Highlight
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        const currentId = section.getAttribute('id');
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile Navigation Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show-mobile');
    });
  }

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      showToast(`Thank you ${name}! Your portfolio inquiry for Zuper has been recorded.`);
      contactForm.reset();
    });
  }
});

// Toast Helper Function
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  
  if (toast && toastMessage) {
    toastMessage.textContent = msg;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
}

// Copy Contact Helper
function copyContact(topic) {
  showToast(`Inquiring about: ${topic}. Contact Manoj at manojvenkatesan528@gmail.com`);
}

// AI-First Incident Workflow Simulator (Zuper Portfolio Special Feature)
function runAiSimulation() {
  const output = document.getElementById('ai-output');
  const btn = document.getElementById('trigger-ai-btn');
  
  if (!output || !btn) return;

  btn.disabled = true;
  btn.style.opacity = '0.6';
  
  const steps = [
    { text: '📡 Ingesting live HD video & IoT telemetry feeds from Urban Intersection #42...', delay: 600, color: '#06b6d4' },
    { text: '🧠 Executing AI Computer Vision Inference (YOLOv8 + Optical Flow model)...', delay: 1400, color: '#8b5cf6' },
    { text: '⚠️ [ALERT DETECTED] Traffic Congestion Index: 89% | Incident Severity: HIGH (Collision Flagged)', delay: 2200, color: '#f59e0b' },
    { text: '⚡ Automating Emergency Dispatch Workflow: Sending Geolocation Data to Nearest Hospital & Traffic Police Dispatcher...', delay: 3000, color: '#10b981' },
    { text: '✅ [WORKFLOW COMPLETE] Real-time incident response time reduced by 64%. Incident report archived.', delay: 3800, color: '#3b82f6' }
  ];

  output.innerHTML = '<span style="color:#06b6d4;">Initializing AI Product Engine...</span>';

  steps.forEach(step => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.style.color = step.color;
      line.style.marginTop = '6px';
      line.textContent = step.text;
      output.appendChild(line);
    }, step.delay);
  });

  setTimeout(() => {
    btn.disabled = false;
    btn.style.opacity = '1';
    showToast('AI Incident Workflow Executed Successfully!');
  }, 4200);
}
