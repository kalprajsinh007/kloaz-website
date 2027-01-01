// === EXPLORE MISSION CINEMATIC LOGIC ===
        document.addEventListener('DOMContentLoaded', () => {
            const btn = document.getElementById('legacy-cta-btn');
            const bookAnchor = document.getElementById('mission-book-anchor');
            const approachHipno = document.getElementById('mission-approach-hipno');
            const approachSvg = document.getElementById('mission-approach-svg');
            const overlay = document.getElementById('mission-book-overlay');
            const shell = document.getElementById('mission-book-shell');
            const pages = document.getElementById('mission-book-pages');
            const closeBtn = document.getElementById('mission-book-close');
            const loginOverlay = document.getElementById('login-overlay');
            const loginForm = document.getElementById('login-form');
            const loginStatus = document.getElementById('login-status');
            const navLoginButtons = Array.from(document.querySelectorAll('button[onclick="openLoginModal()"]'));
            // Services access variables removed
            let isTriggered = false;

            function setLoginButtonState(text) { navLoginButtons.forEach((button) => { button.textContent = text; }); }
            if (sessionStorage.getItem('kloazSignedIn') === 'true') { setLoginButtonState('Signed In'); }

            window.openLoginModal = function() { loginOverlay.style.display = 'flex'; loginStatus.textContent = ''; };
            window.closeLoginModal = function() { loginOverlay.style.display = 'none'; };

            if (loginForm) {
                loginForm.addEventListener('submit', (event) => {
                    event.preventDefault();
                    const email = document.getElementById('login-email').value.trim();
                    const password = document.getElementById('login-password').value.trim();
                    if (!email || !password) { loginStatus.textContent = 'Enter both email and password.'; loginStatus.classList.remove('text-green-600','text-muted'); loginStatus.classList.add('text-maroon-600'); return; }
                    sessionStorage.setItem('kloazSignedIn', 'true'); sessionStorage.setItem('kloazUserEmail', email);
                    if (document.getElementById('login-remember').checked) { localStorage.setItem('kloazRememberedEmail', email); }
                    setLoginButtonState('Signed In');
                    loginStatus.textContent = 'Signed in as ' + email + '.'; loginStatus.classList.remove('text-maroon-600','text-muted'); loginStatus.classList.add('text-green-600');
                    setTimeout(() => { window.closeLoginModal(); }, 900);
                });
            }
            loginOverlay.addEventListener('click', (event) => { if (event.target === loginOverlay) window.closeLoginModal(); });

            // Services access logic removed

            const rememberedEmail = localStorage.getItem('kloazRememberedEmail');
            if (rememberedEmail) { document.getElementById('login-email').value = rememberedEmail; document.getElementById('login-remember').checked = true; }

            if (typeof showServiceDetail === 'function') { showServiceDetail('dashboards', false); }

            function closeMissionOverlay() {
                overlay.classList.remove('mission-overlay-active'); shell.classList.remove('mission-book-active'); pages.classList.remove('mission-pages-visible'); document.body.classList.remove('mission-zooming');
                setTimeout(() => { overlay.style.display = 'none'; }, 400);
                approachHipno.classList.remove('mission-dive'); approachHipno.style.display = 'none'; approachHipno.style.transform = 'translateX(0)'; approachSvg.classList.remove('is-walking');
                isTriggered = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
            }

            if(btn) {
                btn.addEventListener('click', () => {
                    if (isTriggered) return; isTriggered = true;
                    btn.style.opacity = '0.8'; btn.style.cursor = 'default';
                    document.body.classList.add('mission-zooming');
                    approachHipno.style.display = 'block'; approachSvg.classList.add('is-walking');
                    if (bookAnchor && btn) {
                        const btnRect = btn.getBoundingClientRect();
                        const bookRect = bookAnchor.getBoundingClientRect();
                        const centerX = window.innerWidth / 2; const centerY = window.innerHeight / 2;
                        
                        // Book entry for the modal shell
                        const fromX = (bookRect.left + bookRect.width / 2) - centerX; const fromY = (bookRect.top + bookRect.height / 2) - centerY;
                        shell.style.setProperty('--book-entry-x', `${fromX}px`); shell.style.setProperty('--book-entry-y', `${fromY}px`);
                        
                        const hipnoWidth = 78; const hipnoHeight = 78;
                        
                        // Start exactly on top of the clicked button
                        const startX = btnRect.left + btnRect.width / 2 - hipnoWidth / 2; 
                        const startY = btnRect.top + btnRect.height / 2 - hipnoHeight / 2;
                        
                        // End at the book graphic
                        const targetX = bookRect.left + bookRect.width / 2 - hipnoWidth / 2; 
                        const targetY = bookRect.top + bookRect.height / 2 - hipnoHeight / 2;
                        
                        const endX = targetX - startX; 
                        const endY = targetY - startY;
                        
                        approachHipno.style.left = `${startX}px`; approachHipno.style.top = `${startY}px`;
                        approachHipno.style.transform = 'translate3d(0, 0, 0)';
                        approachHipno.style.setProperty('--mission-flight-x', `${endX}px`); approachHipno.style.setProperty('--mission-flight-y', `${endY}px`);
                    }
                    requestAnimationFrame(() => { approachHipno.style.transform = 'translate3d(var(--mission-flight-x), var(--mission-flight-y), 0)'; });
                    setTimeout(() => { approachSvg.classList.remove('is-walking'); approachHipno.classList.add('mission-dive'); }, 1450);
                    setTimeout(() => { overlay.style.display = 'flex'; requestAnimationFrame(() => { overlay.classList.add('mission-overlay-active'); shell.classList.add('mission-book-active'); }); }, 1700);
                    setTimeout(() => { pages.classList.add('mission-pages-visible'); }, 2450);
                });
                closeBtn.addEventListener('click', closeMissionOverlay);
                overlay.addEventListener('click', (e) => { if (e.target === overlay) closeMissionOverlay(); });
            }
        });

        // === CONTACT MODAL LOGIC ===
        function openContactModal() {
            const overlay = document.getElementById('contact-overlay');
            const modal = document.getElementById('contact-modal');
            const hipnoContainer = document.getElementById('contact-hipno-container');
            const hipnoDialog = document.getElementById('contact-hipno-dialog');
            
            // Reset state
            document.getElementById('contact-modal-form').classList.remove('hidden');
            document.getElementById('contact-modal-form').reset();
            document.getElementById('contact-modal-success').classList.add('hidden');
            hipnoDialog.style.opacity = '0';
            hipnoDialog.innerHTML = '<div class="w-1.5 h-1.5 bg-maroon-500 rounded-full animate-bounce" style="animation-delay: 0s"></div><div class="w-1.5 h-1.5 bg-maroon-500 rounded-full animate-bounce" style="animation-delay: 0.15s"></div><div class="w-1.5 h-1.5 bg-maroon-500 rounded-full animate-bounce" style="animation-delay: 0.3s"></div>';
            
            overlay.classList.remove('hidden');
            overlay.classList.add('flex');
            
            // Animate in modal
            setTimeout(() => {
                modal.classList.remove('scale-95', 'opacity-0');
                modal.classList.add('scale-100', 'opacity-100');
                
                // Animate in Hipno popping up
                setTimeout(() => {
                    hipnoContainer.classList.remove('translate-y-16', 'opacity-0');
                    hipnoContainer.classList.add('translate-y-0', 'opacity-100');
                    
                    // Show thinking dialog
                    setTimeout(() => {
                        hipnoDialog.style.opacity = '1';
                    }, 400);
                }, 200);
            }, 10);
        }

        function closeContactModal() {
            const overlay = document.getElementById('contact-overlay');
            const modal = document.getElementById('contact-modal');
            const hipnoContainer = document.getElementById('contact-hipno-container');
            
            modal.classList.remove('scale-100', 'opacity-100');
            modal.classList.add('scale-95', 'opacity-0');
            hipnoContainer.classList.remove('translate-y-0', 'opacity-100');
            hipnoContainer.classList.add('translate-y-16', 'opacity-0');
            
            setTimeout(() => {
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
            }, 300);
        }

        // === SCHOOL MODAL LOGIC ===
        function openSchoolModal() {
            const overlay = document.getElementById('school-overlay');
            const modal = document.getElementById('school-modal');
            const hipnoContainer = document.getElementById('school-hipno-container');
            const hipnoDialog = document.getElementById('school-hipno-dialog');
            
            // Reset state
            document.getElementById('school-modal-form').reset();
            document.getElementById('school-modal-form').classList.remove('hidden');
            document.getElementById('school-modal-success').classList.add('hidden');
            
            overlay.classList.remove('hidden');
            overlay.classList.add('flex');
            
            setTimeout(() => {
                modal.classList.remove('scale-95', 'opacity-0');
                modal.classList.add('scale-100', 'opacity-100');
                
                // Animate in Hipno popping up
                setTimeout(() => {
                    hipnoContainer.classList.remove('translate-y-16', 'opacity-0');
                    hipnoContainer.classList.add('translate-y-0', 'opacity-100');
                    
                    // Show thinking dialog
                    setTimeout(() => {
                        hipnoDialog.style.opacity = '1';
                    }, 400);
                }, 200);
            }, 10);
        }

        function closeSchoolModal() {
            const overlay = document.getElementById('school-overlay');
            const modal = document.getElementById('school-modal');
            const hipnoContainer = document.getElementById('school-hipno-container');
            
            modal.classList.remove('scale-100', 'opacity-100');
            modal.classList.add('scale-95', 'opacity-0');
            hipnoContainer.classList.remove('translate-y-0', 'opacity-100');
            hipnoContainer.classList.add('translate-y-16', 'opacity-0');
            
            setTimeout(() => {
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
            }, 300);
        }

        function submitSchoolModal(event) {
            event.preventDefault();
            const form = document.getElementById('school-modal-form');
            const success = document.getElementById('school-modal-success');
            
            form.classList.add('hidden');
            success.classList.remove('hidden');
            success.classList.add('animate-fade-in');
            
            setTimeout(() => {
                closeSchoolModal();
            }, 3000);
        }

        // === DEPLOY ARCHITECTURE MODAL LOGIC ===
        function openDeployModal() {
            const overlay = document.getElementById('deploy-overlay'); const builder = document.getElementById('hipno-builder');
            const blueprint = document.getElementById('blueprint-item'); const modal = document.getElementById('deploy-modal');
            const hipnoSvg = builder.querySelector('svg'); const hipnoDialog = document.getElementById('hipno-dialog');
            overlay.style.display = 'flex';
            modal.classList.add('hidden', 'opacity-0'); modal.classList.remove('glow-maroon');
            document.getElementById('deploy-success').classList.add('hidden'); document.getElementById('deploy-success').classList.remove('flex');
            blueprint.classList.remove('anim-blueprint'); builder.style.transform = 'translateX(-100vw)';
            hipnoSvg.classList.remove('hipno-roam'); hipnoSvg.classList.remove('is-walking'); hipnoDialog.classList.remove('visible');
            document.getElementById('lever-handle').classList.remove('lever-pull');
            document.querySelectorAll('.silo-btn, .protocol-card').forEach(el => el.classList.remove('active'));
            document.getElementById('deploy-terminal').innerHTML = '<div class="opacity-70">> Terminal online.</div><div class="opacity-70">> Awaiting configuration parameters...</div>';
            setTimeout(() => { builder.style.transform = 'translateX(0)'; hipnoSvg.classList.add('is-walking'); }, 100);
            setTimeout(() => { blueprint.classList.add('anim-blueprint'); }, 1500);
            setTimeout(() => { modal.classList.remove('hidden'); setTimeout(() => modal.classList.remove('opacity-0'), 50); hipnoSvg.classList.add('hipno-roam'); }, 2200);
        }
        function closeDeployModal() { document.getElementById('deploy-overlay').style.display = 'none'; }

        function termLog(msg) { const term = document.getElementById('deploy-terminal'); const div = document.createElement('div'); div.innerText = msg; div.classList.add('text-sand', 'animate-flash'); term.appendChild(div); term.scrollTop = term.scrollHeight; }
        function toggleSilo(btn, name) { btn.classList.toggle('active'); if(btn.classList.contains('active')) termLog('> Connected to [' + name + '] data source...'); else termLog('> Disconnected from [' + name + ']...'); }
        function selectProtocol(card, name) { document.querySelectorAll('.protocol-card').forEach(c => c.classList.remove('active')); card.classList.add('active'); termLog('> Optimization goal set: ' + name); }

        // --- Supabase Setup ---
        const supabaseUrl = 'https://ijaxyarejqwswvoofsup.supabase.co';
        const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqYXh5YXJlanF3c3d2b29mc3VwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1ODI2MTAsImV4cCI6MjA5OTE1ODYxMH0.MCpwq13Nm1IiIr11UKuE8G8rB7QDOdvt4x7yMyfUg38';
        const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

        // --- Contact Us Form Handler ---
        document.getElementById('contact-modal-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerText = 'Sending...';
            btn.disabled = true;

            const name = document.querySelector('#contact-modal-form input[type="text"]').value;
            const email = document.querySelector('#contact-modal-form input[type="email"]').value;
            const message = document.querySelector('#contact-modal-form textarea').value;

            try {
                const { error } = await supabaseClient
                    .from('contact_submissions')
                    .insert([{ 
                        name,
                        email,
                        message
                    }]);
                
                if (error) throw error;

                document.getElementById('contact-modal-form').classList.add('hidden');
                document.getElementById('contact-modal-success').classList.remove('hidden');
                document.getElementById('contact-hipno-dialog').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('contact-hipno-dialog').innerHTML = '<div class=\'font-mono text-[9px] font-bold text-emerald-600 uppercase whitespace-nowrap\'>MESSAGE_SENT!</div>';
                    document.getElementById('contact-hipno-dialog').style.opacity = '1';
                }, 300);
            } catch (err) {
                console.error(err);
                alert("Database Error: " + (err.message || JSON.stringify(err)));
            } finally {
                btn.innerText = 'Send Message';
                btn.disabled = false;
            }
        });

        // --- Book Demo Handler ---
        async function runInitProtocol() {
            const btn = document.getElementById('init-protocol-btn');
            btn.innerText = 'INITIALIZING...';
            btn.disabled = true;
            
            termLog('> EXECUTING INITIALIZATION PROTOCOL...');
            document.getElementById('lever-handle').classList.add('lever-pull');
            document.getElementById('hipno-dialog').classList.remove('visible');

            // Gather Data
            const name = document.querySelector('input[placeholder="e.g. Apex Retail Group"]').value;
            const email = document.querySelector('#deploy-modal input[type="email"]').value;
            const employees = document.querySelector('#deploy-modal input[type="number"]').value;
            const contact_number = document.querySelector('#deploy-modal input[type="tel"]').value;
            const selects = document.querySelectorAll('#deploy-modal select');
            const contact_window = selects[0].value;
            const primary_inquiry = selects[1].value;
            const data_sources = Array.from(document.querySelectorAll('.silo-btn.active')).map(b => b.innerText).join(', ');
            const optimization_goal = document.querySelector('.protocol-card.active')?.innerText || '';

            termLog('> Syncing payload to Supabase database...');
            
            try {
                const { error } = await supabaseClient
                    .from('demo_submissions')
                    .insert([{
                        name,
                        email,
                        employees,
                        contact_number,
                        contact_window,
                        primary_inquiry,
                        data_sources,
                        optimization_goal
                    }]);

                if (error) throw error;
                
                termLog('> DATABASE SYNC COMPLETE.');
                
                setTimeout(() => { document.getElementById('deploy-modal').classList.add('glow-maroon'); }, 300);
                setTimeout(() => { document.getElementById('deploy-success').classList.remove('hidden'); document.getElementById('deploy-success').classList.add('flex'); termLog('> DEPLOYMENT SUCCESSFUL.'); }, 1200);
                setTimeout(() => { document.getElementById('hipno-dialog').classList.add('visible'); termLog('> Outbound message sent. Team follow-up queued.'); }, 4000);
            } catch (err) {
                termLog('> ERROR: Failed to sync database: ' + err.message);
                document.getElementById('lever-handle').classList.remove('lever-pull');
            } finally {
                btn.innerText = 'INITIALIZE PROTOCOL';
                btn.disabled = false;
            }
        }

        // === SERVICE CATALOG (BUSINESS DATA) ===
        const serviceCatalog = {
            dashboards: {
                kicker: 'Interactive Dashboards',
                title: 'For Every Business',
                summary: 'Custom interactive dashboards that track sales, finance, inventory, and operations in real-time. Replaces manual reporting with a single live view for management and teams.',
                items: [
                    ['Revenue Dashboard', 'Track monthly revenue, growth rate, top-performing products, and regional sales breakdowns in a single view.'],
                    ['Financial Overview', 'Monitor cash flow, expenses, profit margins, accounts receivable, and financial KPIs with drill-down capability.'],
                    ['Inventory Tracker', 'Live stock levels, reorder alerts, dead stock identification, and supplier performance metrics.'],
                    ['Customer Analytics', 'Customer segmentation, lifetime value, retention rates, and purchase behavior patterns.'],
                    ['Operations Hub', 'Delivery timelines, fulfillment rates, employee productivity, and process bottleneck identification.'],
                    ['AI Insight Panel', 'Automated anomaly detection, trend predictions, and next-best-action recommendations powered by AI.'],
                    ['Custom KPI Cards', 'Define your own metrics and track them with real-time sparklines and comparison benchmarks.'],
                    ['Mobile-Friendly View', 'All dashboards accessible on phone and tablet with responsive layouts.']
                ],
                benefits: [
                    '80% reduction in manual reporting time.',
                    '24/7 visibility into business performance from any device.',
                    'AI-powered alerts surface issues before they become revenue losses.',
                    'Custom dashboards tailored to your industry and specific business needs.'
                ],
                delivery: 'We collect your data, build the dashboard, and deliver a live link within 1 week. Ongoing support and updates included.',
                audience: 'Business owners and managers who want real-time visibility without building a data team.'
            },
            analytics: {
                kicker: 'Sales & Financial Analytics',
                title: 'Deep Business Intelligence',
                summary: 'Comprehensive analysis of your sales, finance, and operations data. Identify revenue opportunities, reduce costs, and forecast trends with advanced modeling.',
                items: [
                    ['Sales Trend Analysis', 'Monthly and quarterly revenue trends with product-level and region-level breakdowns.'],
                    ['Margin Analysis', 'Track profit margins by product, category, and customer segment to identify improvement areas.'],
                    ['Forecast Models', 'Demand forecasting and revenue prediction models with confidence intervals.'],
                    ['Customer Segmentation', 'RFM analysis, cohort analysis, and behavior-based customer grouping.'],
                    ['Cost Optimization', 'Expense categorization, cost-per-acquisition analysis, and efficiency recommendations.'],
                    ['Competitive Benchmarks', 'Industry comparison metrics and positioning analysis.']
                ],
                benefits: [
                    'Spot weak products and underperforming regions before they become revenue losses.',
                    'Forecast demand with 90%+ accuracy using statistical models.',
                    'Reduce costs through data-driven expense analysis.',
                    'Understand which customers drive the most value for targeted retention.'
                ],
                delivery: 'Analysis delivered as interactive dashboards plus a written executive summary with recommendations.',
                audience: 'CEOs, CFOs, and managers who need strategic insights for growth planning and cost optimization.'
            },
            delivery: {
                kicker: 'Done-for-You Service',
                title: 'How the Workflow Runs',
                summary: 'KLOAZ is a done-for-you analytics service. Businesses send their data files and Kloaz returns finished dashboards, reports, and insights.',
                items: [
                    ['No installation', 'No apps, no software setup, and no coding required.'],
                    ['No training', 'Your team keeps using the tools they already have — Excel, Tally, or ERP exports.'],
                    ['Fast turnaround', 'First dashboard draft delivered within 1 week.'],
                    ['Two deliverables', 'Interactive live dashboard plus a written insights report with actionable recommendations.'],
                    ['Ongoing support', 'Dashboard maintenance, data refreshes, and continuous improvement included.']
                ],
                benefits: [
                    'Zero internal workload — send data and receive insights.',
                    'Professional dashboards that impress stakeholders and investors.',
                    'Affordable pricing designed for SMBs without hiring a full data team.',
                    'Scale analytics as your business grows without additional infrastructure.'
                ],
                delivery: 'Business sends data files via email or shared drive, and Kloaz handles analysis, dashboard building, and delivery.',
                audience: 'Businesses that want premium analytics outcomes without hiring an in-house data team.'
            }
        };

        function showServiceDetail(key) {
            const detail = serviceCatalog[key]; if (!detail) return;
            const container = document.getElementById('service-detail-container');
            if(container) { container.style.opacity = '0'; container.style.transform = 'translateY(10px)'; }
            setTimeout(() => {
                document.getElementById('service-detail-kicker').textContent = detail.kicker;
                document.getElementById('service-detail-title').textContent = detail.title;
                document.getElementById('service-detail-summary').textContent = detail.summary;
                document.getElementById('service-detail-delivery').textContent = detail.delivery;
                document.getElementById('service-detail-audience').textContent = detail.audience;
                document.getElementById('service-detail-items').innerHTML = detail.items.map(([label, text], index) => `<div class="bg-void border border-border p-6 rounded-2xl hover:border-maroon-500/50 transition-colors service-pop group" style="animation-delay: ${index * 0.05}s"><div class="w-10 h-10 rounded-full bg-panel border border-border flex items-center justify-center mb-5 group-hover:bg-maroon-900/30 group-hover:border-maroon-500/50 transition-colors"><div class="w-2.5 h-2.5 rounded-full bg-maroon-500/50 group-hover:bg-maroon-500 group-hover:animate-pulse"></div></div><div class="font-mono text-xs text-maroon-500 uppercase tracking-widest font-bold mb-3">${label}</div><p class="text-sm text-muted leading-relaxed font-light">${text}</p></div>`).join('');
                document.getElementById('service-detail-benefits').innerHTML = detail.benefits.map((text, index) => `<div class="flex gap-4 items-start bg-void border border-border p-5 rounded-2xl service-pop hover:border-maroon-500/30 transition-colors" style="animation-delay: ${(index * 0.05) + 0.2}s"><div class="mt-0.5 w-6 h-6 rounded-full bg-maroon-900/40 flex items-center justify-center shrink-0 border border-maroon-500/30"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#C74B6D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><p class="text-sm md:text-base text-sand leading-relaxed">${text}</p></div>`).join('');
                document.querySelectorAll('.service-selector').forEach((button) => { button.classList.toggle('active', button.dataset.service === key); });
                if(container) { container.style.opacity = '1'; container.style.transform = 'translateY(0)'; }
            }, 150);
        }

        // === MOBILE MENU LOGIC ===
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            const btn = document.getElementById('mobile-menu-btn');
            const openIcon = document.getElementById('mobile-menu-open-icon');
            const closeIcon = document.getElementById('mobile-menu-close-icon');
            if (!menu || !btn) return;
            const isHidden = menu.classList.contains('hidden');
            menu.classList.toggle('hidden', !isHidden);
            btn.setAttribute('aria-expanded', String(isHidden));
            if (openIcon && closeIcon) {
                openIcon.classList.toggle('hidden', isHidden);
                closeIcon.classList.toggle('hidden', !isHidden);
            }
        }
        function closeMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            const btn = document.getElementById('mobile-menu-btn');
            const openIcon = document.getElementById('mobile-menu-open-icon');
            const closeIcon = document.getElementById('mobile-menu-close-icon');
            if (!menu || !btn) return;
            menu.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
            if (openIcon && closeIcon) {
                openIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            }
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMobileMenu();
        });
        document.addEventListener('click', (e) => {
            const nav = document.querySelector('nav');
            const menu = document.getElementById('mobile-menu');
            if (nav && menu && !menu.classList.contains('hidden') && !nav.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // === PAGE FLIP LOGIC ===
        function hideAllPages() {
            closeMobileMenu();
            ['manifesto-view', 'services-view', 'education-view', 'contact-view', 'about-view', 'careers-view'].forEach(id => {
                const el = document.getElementById(id);
                if (el && el.classList.contains('page-active')) {
                    el.classList.remove('page-active');
                    el.classList.add('page-hidden-right');
                }
            });
        }
        function resetScroll() {
            window.scrollTo(0, 0);
            const wrapper = document.querySelector('.page-wrapper');
            if (wrapper) wrapper.scrollTop = 0;
        }
        function goHome() {
            resetScroll();
            hideAllPages();
            const landing = document.getElementById('home-view');
            setTimeout(() => { 
                landing.classList.remove('page-hidden-left'); 
                landing.classList.add('page-active'); 
                resetScroll(); 
            }, 100);
        }
        function goToMission() {
            const landing = document.getElementById('home-view');
            if (landing.classList.contains('page-active')) {
                document.getElementById('mission').scrollIntoView({ behavior: 'smooth' });
            } else {
                resetScroll();
                hideAllPages();
                setTimeout(() => { 
                    landing.classList.remove('page-hidden-left'); 
                    landing.classList.add('page-active'); 
                    setTimeout(() => {
                        // Only scroll if they haven't navigated away during the animation
                        if (landing.classList.contains('page-active')) {
                            document.getElementById('mission').scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 650); 
                }, 100);
            }
        }
        function openManifesto() {
            resetScroll();
            const landing = document.getElementById('home-view'); const manifesto = document.getElementById('manifesto-view');
            if (manifesto && manifesto.classList.contains('page-active')) return;
            landing.classList.remove('page-active'); landing.classList.add('page-hidden-left');
            hideAllPages();
            setTimeout(() => { if(manifesto) { manifesto.classList.remove('page-hidden-right'); manifesto.classList.add('page-active'); resetScroll(); } }, 100);
        }
        function closeManifesto() { goHome(); }
        function openServicesPage() {
            resetScroll();
            const landing = document.getElementById('home-view'); const services = document.getElementById('services-view');
            if (services && services.classList.contains('page-active')) return;
            landing.classList.remove('page-active'); landing.classList.add('page-hidden-left');
            hideAllPages();
            setTimeout(() => { if(services) { services.classList.remove('page-hidden-right'); services.classList.add('page-active'); resetScroll(); } }, 100);
        }
        function closeServicesPage() { goHome(); }
        function openEducationPage() {
            resetScroll();
            const landing = document.getElementById('home-view'); const edu = document.getElementById('education-view');
            if (edu && edu.classList.contains('page-active')) return;
            landing.classList.remove('page-active'); landing.classList.add('page-hidden-left');
            hideAllPages();
            setTimeout(() => { if(edu) { edu.classList.remove('page-hidden-right'); edu.classList.add('page-active'); resetScroll(); } }, 100);
        }
        function closeEducationPage() { goHome(); }

        function openAboutPage() {
            resetScroll();
            const landing = document.getElementById('home-view'); const about = document.getElementById('about-view');
            if (about && about.classList.contains('page-active')) return;
            landing.classList.remove('page-active'); landing.classList.add('page-hidden-left');
            hideAllPages();
            setTimeout(() => { if(about) { about.classList.remove('page-hidden-right'); about.classList.add('page-active'); resetScroll(); } }, 100);
        }
        function closeAboutPage() { goHome(); }
        function openCareersPage() {
            resetScroll();
            const landing = document.getElementById('home-view'); const careers = document.getElementById('careers-view');
            if (careers && careers.classList.contains('page-active')) return;
            landing.classList.remove('page-active'); landing.classList.add('page-hidden-left');
            hideAllPages();
            setTimeout(() => { if(careers) { careers.classList.remove('page-hidden-right'); careers.classList.add('page-active'); resetScroll(); } }, 100);
        }
        function closeCareersPage() { goHome(); }
        function toggleChatbot() {
            const chatWindow = document.getElementById('hipno-chat-window');
            const badge = document.getElementById('chat-badge');
            if(badge) badge.style.display = 'none';
            
            if(chatWindow.classList.contains('hidden')) {
                chatWindow.classList.remove('hidden');
                setTimeout(() => {
                    chatWindow.classList.remove('scale-95', 'opacity-0');
                    chatWindow.classList.add('scale-100', 'opacity-100');
                    document.getElementById('hipno-chat-input').focus();
                }, 10);
            } else {
                chatWindow.classList.remove('scale-100', 'opacity-100');
                chatWindow.classList.add('scale-95', 'opacity-0');
                setTimeout(() => { chatWindow.classList.add('hidden'); }, 300);
            }
        }
        
        const chatbotKnowledge = [
            {
                question: "Who founded Kloaz?",
                keywords: ['founder', 'ceo', 'started', 'created', 'owner', 'kalprajsinh rana', 'tanmay mehta', 'kalgi sorathiya', 'funder', 'creater', 'whos the boss', 'foundr'],
                response: "Kloaz was founded by Kalprajsinh Rana, Tanmay Mehta, and Kalgi Sorathiya. They are the visionaries behind our data analytics engine."
            },
            {
                question: "Who is on the team?",
                keywords: ['team', 'members', 'who works', 'employees', 'kalgi sorathiya', 'tanmay mehta', 'sayam sheth', 'vardanvir vaishnav', 'kalprajsinh rana', 'tem', 'tm', 'staff', 'peoples'],
                response: "Our amazing core team includes Kalgi Sorathiya, Tanmay Mehta, Sayam Sheth, and Vardanvir Vaishnav, alongside Kalprajsinh Rana."
            },
            {
                question: "What does Kloaz do?",
                keywords: ['what is kloaz', 'what do you do', 'about', 'services', 'analytics', 'data growth studio', 'what is this', 'what u do', 'wht is', 'wht u do', 'ur services', 'srvc', 'abt'],
                response: "Kloaz transforms raw fragments of data and turns them into meaningful intelligence."
            },
            {
                question: "What is the company name?",
                keywords: ['name of company', 'company name', 'what company', 'name of this', 'cmpny', 'compny', 'name of agency', 'what is your company called', 'company', 'agency', 'what is company'],
                response: "The name of our company is Kloaz. We are a Data Growth Studio!"
            },
            {
                question: "How much does it cost?",
                keywords: ['price', 'cost', 'pricing', 'how much', 'fee', 'prc', 'cst', 'money', 'charge', 'rate', 'budget'],
                response: "We offer custom pricing tailored specifically for SMBs to remain affordable and scalable. If you want a specific quote, please book a demo!"
            },
            {
                question: "How do I contact you?",
                keywords: ['contact', 'email', 'phone', 'reach', 'support', 'help', 'cntct', 'hlp', 'phn', 'call', 'message', 'msg'],
                response: "You can reach out to us directly through the Contact page in our top navigation bar, or book a demo to speak with the team."
            },
            {
                question: "Hello",
                keywords: ['hello', 'hi', 'hey', 'greetings', 'morning', 'afternoon', 'hlo', 'helo', 'hii', 'hy', 'sup'],
                response: "Hello! I'm Hipno. How can I help you with your data today?"
            },
            {
                question: "Who are you?",
                keywords: ['hipno', 'hedgehog', 'mascot', 'who are you', 'your name', 'what are you', 'ur name', 'yr name', 'who r u', 'who r you', 'wat is ur name', 'hypno', 'hegdog'],
                response: "I'm Hipno, the Kloaz hedgehog mascot and your personal AI assistant! I'm here to answer any questions you have about our data services."
            },
            {
                question: "Can you design dashboards?",
                keywords: ['dashboard', 'report', 'visualize', 'chart', 'graph', 'dashbord', 'dash', 'rprt', 'grap', 'visual'],
                response: "We specialize in beautiful, dynamic business dashboards. We can connect to Excel, Tally, ERPs, and databases to build you exactly what you need to see your revenue trends clearly."
            },
            {
                question: "Is my data secure?",
                keywords: ['security', 'safe', 'privacy', 'protect', 'confidential', 'leak', 'secure', 'scrt', 'prvcy', 'hacked'],
                response: "Data security is our top priority. We use enterprise-grade encryption and strict confidentiality protocols to ensure your business data is never exposed or shared."
            },
            {
                question: "Can you connect to my data?",
                keywords: ['integrate', 'connect', 'excel', 'tally', 'google sheets', 'sql', 'erp', 'software', 'database', 'source', 'intgrt', 'cnct', 'excl'],
                response: "We can ingest data from almost anywhere! Excel, CSV exports, Google Sheets, Tally, custom ERPs, and SQL databases. We absorb the chaos so you don't have to."
            },
            {
                question: "How fast is onboarding?",
                keywords: ['time', 'how long', 'fast', 'duration', 'onboarding', 'when', 'tm', 'hw long', 'fst'],
                response: "Our onboarding is incredibly fast. Once we connect to your data sources, we can usually start delivering actionable dashboards within the first week."
            },
            {
                question: "Who is your target audience?",
                keywords: ['who is this for', 'target audience', 'smb', 'enterprise', 'industry', 'clients', 'customers', 'for who', 'who uses', 'clnts'],
                response: "We serve a wide variety of industries including Retail, Manufacturing, E-commerce, Finance, and Real Estate. We primarily focus on SMBs who need enterprise-level analytics without the massive overhead."
            },
            {
                question: "Can I try it for free?",
                keywords: ['trial', 'demo', 'free', 'test', 'try', 'dmo', 'fre', 'tst'],
                response: "We offer customized demo sessions! You can click the 'Book Demo' button in the top right corner of the website to schedule a session with our experts."
            },
            {
                question: "What are your services?",
                keywords: ['services', 'what do you offer', 'what can you do', 'products', 'offerings', 'solutions'],
                response: "We offer three core services: <br>1. Automated Data Pipelines (ETL)<br>2. Interactive Business Dashboards<br>3. Predictive Analytics & AI Models. Check out our Services page for more details!"
            },
            {
                question: "Do you offer internships?",
                keywords: ['internship', 'intern', 'jobs', 'careers', 'hiring', 'work for you', 'join team', 'apply'],
                response: "Yes! We are currently looking for Data Science, Frontend, and Growth Marketing interns. You can apply directly on our Careers page. We offer direct mentorship and a chance to build real products."
            },
            {
                question: "Where does the Book Demo data go?",
                keywords: ['database', 'supabase', 'where is data stored', 'form submission', 'demo data'],
                response: "When you submit a demo request or a contact form, the data is securely sent directly to our Supabase database!"
            },
            {
                question: "Why should I choose Kloaz?",
                keywords: ['why kloaz', 'benefits', 'advantage', 'why choose you', 'better'],
                response: "Because we don't just build dashboards—we build growth engines. We focus on speed, premium design, and turning chaotic data into actionable intelligence."
            },
            {
                question: "What is KLOAZ Education?",
                keywords: ['education', 'school', 'student', 'report card', 'kloaz education', 'monthly report', 'parents', 'principal', 'erp', 'edtech', 'marks'],
                response: "KLOAZ Education is a Monthly Student Intelligence Report Service for schools. For just ₹30/month per student, we turn simple Excel grade sheets into beautiful, printed AI intelligence reports delivered to every parent, identifying trends, risks, and predictions."
            },
            {
                question: "How much does KLOAZ Education cost?",
                keywords: ['education price', 'school cost', 'how much for school', 'student price', 'education pricing', 'report card cost'],
                response: "KLOAZ Education costs just ₹30 per student per month (or ₹360 per year). That's cheaper than a single notebook, yet provides parents with a beautiful, printed 1-page intelligence report every single month!"
            },
            {
                question: "How is KLOAZ Education different from an ERP?",
                keywords: ['erp vs kloaz', 'why not erp', 'app vs kloaz', 'school app', 'fedena', 'vidyalaya', 'edumarshal', 'software for school'],
                response: "Unlike ERPs that cost lakhs, take months to set up, and just show raw data on a confusing app, KLOAZ is an intelligence engine. We cost ₹0 for schools (parents pay ₹30/m), require ZERO setup, and deliver physical, printed reports that tell parents exactly what to do."
            }
        ];

        function getBotResponse(input) {
            const text = input.toLowerCase();
            // Check for exact question match first
            for (let rule of chatbotKnowledge) {
                if (rule.question && text === rule.question.toLowerCase()) return rule.response;
            }
            // Check for keyword match
            for (let rule of chatbotKnowledge) {
                if (!rule.keywords) continue;
                for (let kw of rule.keywords) {
                    if (text.includes(kw)) {
                        return rule.response;
                    }
                }
            }
            return "That's a great question! I'm still learning every specific detail, but my human team (Kalprajsinh, Kalgi, and Tanmay) would be happy to help. You can reach them via the Contact page!";
        }

        function handleChatInput() {
            const input = document.getElementById('hipno-chat-input');
            const dropdown = document.getElementById('hipno-suggestions');
            const text = input.value.trim().toLowerCase();
            
            if (!text) {
                dropdown.classList.add('hidden');
                dropdown.innerHTML = '';
                return;
            }

            // Find matching questions safely
            const matches = chatbotKnowledge.filter(rule => {
                if (!rule.question || !rule.keywords) return false;
                return rule.question.toLowerCase().includes(text) || rule.keywords.some(kw => kw.includes(text));
            });

            if (matches.length > 0) {
                dropdown.innerHTML = matches.map(rule => `
                    <button type="button" onclick="selectSuggestion('${rule.question.replace(/'/g, "\\'")}')" class="w-full text-left px-4 py-2 text-sm text-sand hover:bg-maroon-50 hover:text-maroon-700 transition-colors focus:bg-maroon-50 focus:outline-none">
                        ${rule.question}
                    </button>
                `).join('');
                dropdown.classList.remove('hidden');
            } else {
                dropdown.classList.add('hidden');
                dropdown.innerHTML = '';
            }
        }

        function selectSuggestion(question) {
            const input = document.getElementById('hipno-chat-input');
            const dropdown = document.getElementById('hipno-suggestions');
            input.value = question;
            dropdown.classList.add('hidden');
            input.focus();
            
            // Trigger form submission
            document.getElementById('hipno-chat-form').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }

        function handleChatSubmit(e) {
            if(e) e.preventDefault();
            const input = document.getElementById('hipno-chat-input');
            const text = input.value.trim();
            if(!text) return;
            
            document.getElementById('hipno-suggestions').classList.add('hidden');
            
            const messages = document.getElementById('hipno-chat-messages');
            messages.innerHTML += `
                <div class="flex items-start gap-2 justify-end">
                    <div class="bg-maroon-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 text-sm shadow-sm max-w-[85%] leading-relaxed">
                        ${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
                    </div>
                </div>
            `;
            input.value = '';
            messages.scrollTop = messages.scrollHeight;
            
            const typingId = 'typing-' + Date.now();
            setTimeout(() => {
                messages.innerHTML += `
                    <div id="${typingId}" class="flex items-start gap-2">
                        <div class="w-6 h-6 bg-maroon-100 rounded-full flex items-center justify-center shrink-0 border border-maroon-200 mt-1">
                            <span class="font-mono text-[8px] font-bold text-maroon-700">HP</span>
                        </div>
                        <div class="bg-white border border-border rounded-2xl rounded-tl-sm px-4 py-3 text-sm shadow-sm flex gap-1">
                            <div class="w-1.5 h-1.5 bg-maroon-400 rounded-full animate-bounce" style="animation-delay: 0s"></div>
                            <div class="w-1.5 h-1.5 bg-maroon-400 rounded-full animate-bounce" style="animation-delay: 0.15s"></div>
                            <div class="w-1.5 h-1.5 bg-maroon-400 rounded-full animate-bounce" style="animation-delay: 0.3s"></div>
                        </div>
                    </div>
                `;
                messages.scrollTop = messages.scrollHeight;
                
                setTimeout(() => {
                    const typingEl = document.getElementById(typingId);
                    if(typingEl) typingEl.remove();
                    
                    const botReply = getBotResponse(text);
                    
                    messages.innerHTML += `
                        <div class="flex items-start gap-2">
                            <div class="w-6 h-6 bg-maroon-100 rounded-full flex items-center justify-center shrink-0 border border-maroon-200 mt-1">
                                <span class="font-mono text-[8px] font-bold text-maroon-700">HP</span>
                            </div>
                            <div class="bg-white border border-border rounded-2xl rounded-tl-sm px-4 py-2 text-sm text-sand shadow-sm max-w-[85%] leading-relaxed">
                                ${botReply}
                            </div>
                        </div>
                    `;
                    messages.scrollTop = messages.scrollHeight;
                }, 1000 + Math.random() * 500);
            }, 400);
        }

document.addEventListener("DOMContentLoaded", () => {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

                document.querySelectorAll('.scroll-reveal').forEach(el => {
                    observer.observe(el);
                });

                // Prevent hidden-overlay scroll-reveal elements from staying invisible on open
                document.querySelectorAll('#deploy-modal .scroll-reveal').forEach(el => {
                    el.classList.add('active');
                });
            });