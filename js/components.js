/**
 * INNOVAX SOLUTIONS — SHARED LAYOUT HYDRATION (HEADER, MOBILE DRAWER & FOOTER)
 * Single source of truth for navigation and footer markup across all pages.
 * Automatically resolves relative paths and highlights the active route.
 */

(function () {
  /**
   * Determines the relative path prefix back to the workspace root
   * based on the current page's directory depth.
   */
  function getRootPath() {
    const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    if (path.includes('/ems/') || path.includes('/contact/')) {
      return '../';
    }
    return '';
  }

  /**
   * Returns a route key matching the active page so the nav bar
   * can apply the `.active` state and `aria-current="page"`.
   */
  function getActiveRoute() {
    const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    if (path.endsWith('/ems/preschool.html')) return 'preschool';
    if (path.endsWith('/ems/school.html')) return 'school';
    if (path.endsWith('/ems/college.html')) return 'college';
    if (path.endsWith('/ems/training.html')) return 'training';
    if (path.endsWith('/ems/pricing.html') || path.endsWith('/ems/loding.html')) return 'pricing';
    if (path.endsWith('/ems/trial.html')) return 'trial';
    if (path.includes('/ems/')) return 'ems';
    if (path.includes('/contact/')) return 'contact';
    return 'ems';
  }

  /**
   * Builds the sticky header and responsive mobile drawer HTML.
   */
  function getHeaderHTML(r) {
    return `
    <div class="header-container">
      <a href="${r}aboutus.html" class="site-logo">
        <img src="${r}assets/images/logo-NoBG.png" alt="Innovax Solutions" class="header-logo-img">
      </a>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-list">
          <!-- 1. About Us  -->
          <li class="nav-item" data-menu-trigger="about">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              About Us            </button>
            
          </li>

          <!-- 2. Products Mega Menu -->
          <li class="nav-item" data-menu-trigger="products">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Products
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="mega-menu-wrapper">
              <div class="mega-menu-inner-3col">

                <!-- Col 2: Sector Wise (17 Sectors) -->
                <div class="mega-menu-col">
                  <div class="mega-col-title purple">Sector Wise (17 Sectors)</div>
                  <div class="mega-links-list" style="display:grid; grid-template-columns: 1fr 1fr; gap:0.2rem 0.5rem; width: 30rem; ">
                    <a href="${r}comingSoon.html" class="mega-sub-link">Asset Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Practice Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Billboard Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Education Managemnt</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Garment Manufacturing Managemnt</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Tea Manufacturing Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Print Media Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Real State Management</a>
                    <a href="${r}comingSoon.html  " class="mega-sub-link">Restaurant Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Service Provider Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Vehicle Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Bakery Manufacturing Management</a>
                  </div>
                  <div class="mega-col-footer"><a href="${r}solutions/sector/index.html" class="mega-view-all-link">View All 17 Sectors →</a></div>
                </div>

                <!-- Col 3: Product Wise (6 Products) -->
                <div class="mega-menu-col">
                  <div class="mega-col-title dark">Product Wise (6 Products)</div>
                  <div class="mega-links-list">
                    <a href="${r}comingSoon.html" class="mega-sub-link">Accounting</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Asset Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Customer Relationship Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">  HR Management Engine</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Inventory Management</a>
                    <a href="${r}comingSoon.html" class="mega-sub-link">Fleet Management</a>
                  </div>
                  <div class="mega-col-footer"><a href="${r}solutions/products/index.html" class="mega-view-all-link">View All 6 Products →</a></div>
                </div>

                <!-- Col 4: Services (6 Services) -->
                <div class="mega-menu-col">
                  <div class="mega-col-title teal">Services (6 Services)</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  Custom Software Dev</a>
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  Digital Transformation</a>
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  Business Automation</a>
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  Cloud & DevOps</a>
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  AI & BI Analytics</a>
                    <a href="${r}solutions/services/index.html" class="mega-sub-link">  24/7 Enterprise Support</a>
                  </div>
                  <div class="mega-col-footer"><a href="${r}solutions/services/index.html" class="mega-view-all-link">View All Services →</a></div>
                </div>
              </div>
            </div>
          </li>

          <!-- 3. Our SaaS Mega Menu -->
          <li class="nav-item" data-menu-trigger="apps">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Our SaaS
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="mega-menu-wrapper">
              <div class="mega-menu-inner-grid4">
                <!-- 1. Finance -->
                <div class="mega-menu-col">
                  <div class="mega-col-title green">Education Management System</div><a href="../ems/index.html">
                  <div class="mega-links-list">
                    <a href="../ems/index.html" class="mega-sub-link">EMS Hub</a>
                    <a href="../ems/preschool.html" class="mega-sub-link">Pre-School EMS</a>
                    <a href="../ems/school.html" class="mega-sub-link">School EMS</a>
                    <a href="../ems/college.html" class="mega-sub-link">College EMS</a>
                    <a href="../ems/training.html" class="mega-sub-link">Training EMS</a>
                    <a href="../ems/pricing.html" class="mega-sub-link">EMS Pricing</a>

                  </div>
                  </a>
                </div>

                <!-- 2. Total Solution Management -->
                <div class="mega-menu-col">
                  <div class="mega-col-title purple">Total Solutions Management</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/products/index.html#crm" class="mega-sub-link">  CRM & Pipelines</a>
                    <a href="${r}solutions/products/index.html#sales" class="mega-sub-link">  Sales Quotations & Orders</a>
                    <a href="${r}solutions/products/index.html#pos" class="mega-sub-link">  Point of Sale (POS)</a>
                    <a href="${r}solutions/products/index.html#subscriptions" class="mega-sub-link">  Subscriptions & Recurring</a>
                  </div>
                </div>

                <!-- 3. Restaurant Management System -->
                <div class="mega-menu-col">
                  <div class="mega-col-title dark">Restaurant Management System</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/products/hrms/index.html" class="mega-sub-link">  Employees Directory</a>
                    <a href="${r}solutions/products/hrms/index.html" class="mega-sub-link">  Recruitment & ATS</a>
                    <a href="${r}solutions/products/hrms/index.html" class="mega-sub-link">  Time Off & Leaves</a>
                    <a href="${r}solutions/products/hrms/index.html" class="mega-sub-link">  Appraisals & Performance</a>
                  </div>
                </div>

                <!-- 4. Practice Management System -->
                <div class="mega-menu-col">
                  <div class="mega-col-title teal">Practice Management System</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/products/index.html#inventory" class="mega-sub-link">  Inventory & Stock</a>
                    <a href="${r}solutions/products/index.html#manufacturing" class="mega-sub-link">  Manufacturing (BOM/Work Orders)</a>
                    <a href="${r}solutions/products/index.html#purchase" class="mega-sub-link">  Purchase & Vendors</a>
                    <a href="${r}solutions/products/index.html#project" class="mega-sub-link">  Project & Timesheets</a>
                    <a href="${r}solutions/products/index.html#field" class="mega-sub-link">  Field Service & Helpdesk</a>
                  </div>
                </div>

              </div>
            </div>
          </li>

          <!-- 4. Industries Mega Menu -->
          <li class="nav-item" data-menu-trigger="industries">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Industries
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="mega-menu-wrapper">
              <div class="mega-menu-inner-grid6">
                <!-- 1. Banking & Finance -->
                <div class="mega-menu-col">
                  <div class="mega-col-title green">Banking & Finance</div>
                  <div class="mega-links-list">
                    <a href="${r}industries/index.html" class="mega-sub-link">  Commercial Banks</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Development Bank</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Micro-Finance & Sahakari</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Remittance & Digital Wallet</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Life & Non-Life Insurance</a>
                  </div>
                </div>

                <!-- 2. Education -->
                <div class="mega-menu-col">
                  <div class="mega-col-title purple">Education</div>
                  <div class="mega-links-list">
                    <a href="${r}ems/college.html" class="mega-sub-link">  Universities & Campuses</a>
                    <a href="${r}ems/college.html" class="mega-sub-link">  Affiliated Colleges (+2, Bachelor)</a>
                    <a href="${r}ems/school.html" class="mega-sub-link">  Schools (K-12 & Pre-Schools)</a>
                    <a href="${r}ems/index.html" class="mega-sub-link">  Professional Training Institutes</a>
                  </div>
                </div>

                <!-- 3. Audit Firm -->
                <div class="mega-menu-col">
                  <div class="mega-col-title dark">Audit Firm & Legal</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/sector/index.html#audit" class="mega-sub-link">  Chartered Accountant (CA) Firms</a>
                    <a href="${r}solutions/sector/index.html#audit" class="mega-sub-link">  Law Firms & Advocates</a>
                    <a href="${r}solutions/sector/index.html" class="mega-sub-link">  Recruitment & Manpower Agencies</a>
                  </div>
                </div>

                <!-- 4. Hospitality & Travel -->
                <div class="mega-menu-col">
                  <div class="mega-col-title teal">Hospitality & Travel</div>
                  <div class="mega-links-list">
                    <a href="${r}solutions/sector/restaurant-management/index.html" class="mega-sub-link">  Restaurants, Chiyaghar & Cafe</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Hotels & Hospitality Resorts</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Travel, Tour & Trekking Agencies</a>
                  </div>
                </div>

                <!-- 5. Healthcare & Tech -->
                <div class="mega-menu-col">
                  <div class="mega-col-title green">Healthcare & Tech</div>
                  <div class="mega-links-list">
                    <a href="${r}industries/index.html" class="mega-sub-link">  Hospitals & Polyclinics</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  ISPs & Telecom Networks</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  E-commerce Marketplaces</a>
                  </div>
                </div>

                <!-- 6. Media & Enterprises -->
                <div class="mega-menu-col">
                  <div class="mega-col-title purple">Media & Enterprises</div>
                  <div class="mega-links-list">
                    <a href="${r}industries/index.html" class="mega-sub-link">  TV & News Channels</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Print & Online Media</a>
                    <a href="${r}industries/index.html" class="mega-sub-link">  Multinational Corporations (MNCs)</a>
                  </div>
                </div>
              </div>
            </div>
          </li>

<!-- 5. Company Dropdown -->
          <li class="nav-item" data-menu-trigger="about">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Company
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="dropdown-menu-single">
              <a href="https://innovaxsolutions.com.np/about-us" class="dropdown-single-link">
                 Our Company
              </a>
              <a href="https://innovaxsolutions.com.np/about-us" class="dropdown-single-link">
                 Why Innovax?
              </a>
              <a href="${r}about/index.html" class="dropdown-single-link">
                 Services
              </a>
              <a href="${r}resources/index.html" class="dropdown-single-link">
                 Life at Innovax 
              </a>
              <a href="${r}contact/index.html" class="dropdown-single-link">
                 Careers
              </a>
            </div>
          </li>

          <!-- 6. Contact Dropdown -->
          <li class="nav-item" data-menu-trigger="about">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Contact
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="dropdown-menu-single">
              <a href="../contact/index.html" class="dropdown-single-link">
                 Demo Session
              </a>
              <a href="../ems/trial.html" class="dropdown-single-link">
                 15-day Trial
              </a>
              <a href="../contact/index.html" class="dropdown-single-link">
                 Contact Us
              </a>
              <a href="https://innovaxsolutions.com.np/web/login" class="dropdown-single-link">
                 Sign In
              </a>
            </div>
          </li>

          <!-- 7. Resources Dropdown -->
          <li class="nav-item" data-menu-trigger="about">
            <button class="nav-link" aria-expanded="false" aria-haspopup="true">
              Resources
              <svg class="caret" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
            <div class="dropdown-menu-single">
              <a href="${r}index.html" class="dropdown-single-link">
                 Success Stories
              </a>
              <a href="${r}about/index.html" class="dropdown-single-link">
                 Blog
              </a>
              <a href="${r}resources/index.html" class="dropdown-single-link">
                 Guides 
              </a>
              <a href="${r}contact/index.html" class="dropdown-single-link">
                 Comparison
              </a>
              <a href="${r}contact/index.html" class="dropdown-single-link">
                 Brochures
              </a>
            </div>
          </li>



        </ul>
      </nav>

      <!-- Action Buttons -->
      <div class="header-actions">
        <a href="${r}contact/index.html" class="btn-header-demo" data-action="book-demo">
          Book a Call
        </a>
      </div>

      <!-- Mobile Hamburger Button -->
      <button class="mobile-toggle-btn" aria-label="Open mobile navigation" id="mobile-toggle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>

    <!-- Mobile Drawer & Overlay -->
    <div class="mobile-drawer-overlay" id="mobile-overlay"></div>
    <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div class="mobile-drawer-header">
        <div class="site-logo">
          <div class="logo-badge">IS</div>
          <div class="logo-text">Innovax<span>.</span></div>
        </div>
        <button class="mobile-drawer-close" id="mobile-close" aria-label="Close menu">&times;</button>
      </div>

      <div class="mobile-drawer-body">
        <a href="${r}index.html" class="mobile-nav-link">Home</a>

        <!-- About Us Accordion -->
        <button class="mobile-accordion-toggle">
          About Us <span>▾</span>
        </button>
        <div class="mobile-accordion-content">
          <a href="${r}index.html" class="mobile-accordion-link">Our Company / Home</a>
          <a href="${r}about/index.html" class="mobile-accordion-link">Careers</a>
          <a href="${r}resources/index.html" class="mobile-accordion-link">Blog (no success stories)</a>
          <a href="${r}contact/index.html" class="mobile-accordion-link">Help (to contact us)</a>
        </div>

        <!-- Products Accordion -->
        <button class="mobile-accordion-toggle">
          Products <span>▾</span>
        </button>
        <div class="mobile-accordion-content">
          <strong style="font-size:0.75rem; color:var(--color-primary-green); text-transform:uppercase;">SaaS Apps (6 Modules)</strong>
          <a href="${r}saas/index.html" class="mobile-accordion-link">Total Solution Management</a>
          <a href="${r}ems/school.html" class="mobile-accordion-link">School Management System</a>
          <a href="${r}ems/college.html" class="mobile-accordion-link">College Management System</a>
          <a href="${r}ems/index.html" class="mobile-accordion-link">Training / Institute System</a>
          <a href="${r}solutions/sector/restaurant-management/index.html" class="mobile-accordion-link">Restaurant Management</a>
          <a href="${r}solutions/sector/index.html" class="mobile-accordion-link">Practice / Audit System</a>
          <hr style="border:0; border-top:1px solid #E2E8F0; margin:4px 0;">
          <a href="${r}solutions/sector/index.html" class="mobile-accordion-link">Sector Wise (17 Sectors)</a>
          <a href="${r}solutions/products/index.html" class="mobile-accordion-link">Product Wise (6 Products)</a>
          <a href="${r}solutions/services/index.html" class="mobile-accordion-link">Services (6 Services)</a>
        </div>

        <!-- Our Apps Accordion -->
        <button class="mobile-accordion-toggle">
          Our Apps <span>▾</span>
        </button>
        <div class="mobile-accordion-content">
          <a href="${r}solutions/products/index.html#accounting" class="mobile-accordion-link">Finance & Accounting</a>
          <a href="${r}solutions/products/index.html#crm" class="mobile-accordion-link">Sales & CRM</a>
          <a href="${r}solutions/products/hrms/index.html" class="mobile-accordion-link">Human Resources (HRMS)</a>
          <a href="${r}solutions/products/index.html#inventory" class="mobile-accordion-link">Operations & Inventory</a>
          <a href="${r}solutions/services/index.html" class="mobile-accordion-link">Marketing & Web</a>
          <a href="${r}solutions/products/index.html" class="mobile-accordion-link">Productivity & VOIP</a>
        </div>

        <!-- Industries Accordion -->
        <button class="mobile-accordion-toggle">
          Industries <span>▾</span>
        </button>
        <div class="mobile-accordion-content">
          <a href="${r}industries/index.html" class="mobile-accordion-link">Banking & Finance</a>
          <a href="${r}ems/index.html" class="mobile-accordion-link">Education (School/College)</a>
          <a href="${r}solutions/sector/index.html#audit" class="mobile-accordion-link">Audit Firm & Legal</a>
          <a href="${r}solutions/sector/restaurant-management/index.html" class="mobile-accordion-link">Hospitality & Travel</a>
          <a href="${r}industries/index.html" class="mobile-accordion-link">Healthcare & Tech</a>
          <a href="${r}industries/index.html" class="mobile-accordion-link">Media & Enterprises</a>
        </div>

        <a href="${r}contact/index.html" class="mobile-nav-link">Contact</a>
      </div>

      <div class="mobile-drawer-footer">
        <a href="${r}contact/index.html" class="btn btn-outline-purple btn-sm btn-block" style="text-align:center;">Book a Demo</a>
        <a href="${r}ems/trial.html" class="btn btn-primary btn-sm btn-block" style="text-align:center;">Free Trial (15 Days)</a>
        <div class="mobile-contact-pill">
        <strong>+977 9705429513</strong> / <strong>9705429514</strong><br>
        Thapathali Kabil Marga, 11, Kathmandu
        </div>
      </div>
    </div>
    `;
  }

  /**
   * Builds the 5-column global footer HTML with valid relative paths.
   */
  function getFooterHTML(r) {
    return `
    <div class="container">
      <div class="footer-top">
        <!-- Col 1: Logo & Company Description & Social -->
        <div class="footer-brand">
          <a href="${r}aboutus.html" class="site-logo">
        <img src="${r}assets/images/Logo- bgWhite.png" alt="Innovax Solutions" class="header-logo-img">
      </a>
          <p>Innovax Solutions builds next-generation SaaS platforms, enterprise management systems, and automated cloud workflows tailored to Nepali businesses and institutions.</p>
          <div class="footer-social">
            <a href="https://facebook.com" class="social-link" aria-label="Facebook" target="_blank" rel="noopener">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://instagram.com" class="social-link" aria-label="Instagram" target="_blank" rel="noopener">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://linkedin.com" class="social-link" aria-label="LinkedIn" target="_blank" rel="noopener">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        <!-- Col 2: About Us -->
        <div class="footer-col">
          <h4>About Us</h4>
          <div class="footer-links">
            <a href="${r}index.html">Our Company</a>
            <a href="${r}about/index.html">Careers</a>
            <a href="${r}resources/index.html">Resources</a>
            <a href="${r}contact/index.html">Contact Us</a>
          </div>
        </div>

        <!-- Col 3: Products -->
        <div class="footer-col">
          <h4>Products</h4>
          <div class="footer-links">
            <a href="${r}saas/index.html">SaaS Apps (6 Modules)</a>
            <a href="${r}solutions/sector/index.html">Sectorwise Systems (17)</a>
            <a href="${r}solutions/products/index.html">Product wise System (6)</a>
            <a href="${r}solutions/services/index.html">Custom Enterprise Services</a>
          </div>
        </div>

        <!-- Col 4: Our SaaS -->
        <div class="footer-col">
          <h4>Our SaaS</h4>
          <div class="footer-links">
            <a href="${r}solutions/products/index.html#accounting">EMS Hub</a>
            <a href="${r}solutions/products/index.html#crm">Pre-school EMS</a>
            <a href="${r}solutions/products/hrms/index.html">School EMS</a>
            <a href="${r}solutions/products/index.html#inventory">College EMS</a>
            <a href="${r}solutions/services/index.html">Training EMS </a>
            <a href="${r}solutions/products/index.html">EMS Pricing</a>
          </div>
        </div>

        <!-- Col 5: Contact Us & Map -->
        <div class="footer-col">
          <h4>Contact Us</h4>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            <a href="mailto:info@innovaxsolutions.com.np" style="color:inherit;">info@innovaxsolutions.com.np</a>
          </div>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>+977 9705429513 / 9705429514</span>
          </div>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Thapathali Kabil Marga, 11, Kathmandu Nepal</span>
          </div>
          <!-- Interactive Stylized Mini Map -->
          <div class="footer-map-container" title="Innovax Solutions Office Location">
            <iframe 
              src="https://maps.google.com/maps?q=Thapathali%20Kabil%20Marga%2C%20Kathmandu%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
              aria-label="Innovax Solutions Location Map">
            </iframe>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div>© 2026 Innovax Solutions Pvt. Ltd. Registered in Nepal. All rights reserved.</div>
        <div class="footer-bottom-links">
          <a href="${r}about/index.html">Privacy Policy</a>
          <a href="${r}about/index.html">Terms of Service</a>
          <a href="${r}contact/index.html">Security</a>
        </div>
      </div>
    </div>
    `;
  }
  /**
   * Injects shared header/footer into `#standard-header` and `#standard-footer`
   * and appends the floating quick-nav / back-to-top widget once.
   */
  function hydrateLayout() {
    const root = getRootPath();
    const active = getActiveRoute();

    const headerEl = document.getElementById('standard-header');
    if (headerEl && !headerEl.dataset.hydrated) {
      headerEl.innerHTML = getHeaderHTML(root, active);
      headerEl.dataset.hydrated = 'true';
    }

    const footerEl = document.getElementById('standard-footer');
    if (footerEl && !footerEl.dataset.hydrated) {
      footerEl.innerHTML = getFooterHTML(root);
      footerEl.dataset.hydrated = 'true';
    }

    // Add floating quick action bar once per page for smooth navigation
    if (!document.getElementById('floating-quick-nav')) {
      const quickNav = document.createElement('div');
      quickNav.id = 'floating-quick-nav';
      quickNav.className = 'floating-quick-nav';
      quickNav.innerHTML = `
        <a href="${root}ems/trial.html" class="quick-nav-pill" title="Start 15-Day Free Trial">
          <span class="pulse-dot" aria-hidden="true"></span>
          <span>15-Day Trial</span>
        </a>
        <button type="button" class="quick-nav-top" id="back-to-top-btn" aria-label="Scroll back to top" title="Back to top">
          ↑
        </button>
      `;
      document.body.appendChild(quickNav);
    }
  }

  document.addEventListener('DOMContentLoaded', hydrateLayout);

  window.InnovaxComponents = {
    getRootPath,
    getActiveRoute,
    getHeaderHTML,
    getFooterHTML,
    hydrateLayout
  };
})();
