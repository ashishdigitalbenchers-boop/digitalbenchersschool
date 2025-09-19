// Enhanced JavaScript functionality for Digital Benchers Platform

// Utility Functions
class DigitalBenchersApp {
    constructor() {
        this.currentUser = null;
        this.currentUserType = 'student';
        this.currentModule = 'home';
        this.notifications = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupKeyboardNavigation();
        this.setupNotificationSystem();
        console.log('Digital Benchers App initialized');
    }

    setupEventListeners() {
        // Form submissions
        document.addEventListener('submit', (e) => this.handleFormSubmission(e));
        
        // Click events
        document.addEventListener('click', (e) => this.handleClicks(e));
        
        // Window events
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('beforeunload', () => this.saveUserSession());
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'h':
                        e.preventDefault();
                        this.showKeyboardShortcuts();
                        break;
                    case 'n':
                        e.preventDefault();
                        this.focusOnNavigation();
                        break;
                    case '/':
                        e.preventDefault();
                        this.focusOnSearch();
                        break;
                }
            }
            
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    setupNotificationSystem() {
        this.notificationContainer = document.createElement('div');
        this.notificationContainer.className = 'notification-container';
        this.notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(this.notificationContainer);
    }

    // Notification Methods
    showNotification(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center;">
                    <i class="fas fa-${this.getNotificationIcon(type)}" style="margin-right: 10px;"></i>
                    <span>${message}</span>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: inherit; cursor: pointer; padding: 5px;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        this.notificationContainer.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove
        if (duration > 0) {
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, duration);
        }
        
        return notification;
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle', 
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Enhanced Form Handling
    handleFormSubmission(e) {
        const form = e.target;
        
        if (form.id === 'login-form') {
            e.preventDefault();
            this.handleLogin(form);
        } else if (form.id === 'assignmentForm') {
            e.preventDefault();
            this.handleAssignmentCreation(form);
        } else if (form.id === 'communicationForm') {
            e.preventDefault();
            this.handleCommunicationSend(form);
        }
    }

    async handleLogin(form) {
        const formData = new FormData(form);
        const username = formData.get('username') || document.getElementById('username').value;
        const password = formData.get('password') || document.getElementById('password').value;
        const classLevel = document.getElementById('class').value;
        
        this.showLoading(form.querySelector('.btn'));
        
        try {
            // Simulate login process
            await this.delay(1500);
            
            if (this.currentUserType === 'student') {
                if (username === 'student' && password === 'password' && classLevel) {
                    this.currentUser = {
                        id: '1',
                        name: 'Aarav Kumar',
                        username: username,
                        class_level: parseInt(classLevel),
                        userType: 'student'
                    };
                    this.showNotification('Login successful! Welcome back, Aarav!', 'success');
                    await this.loadStudentApplication();
                } else {
                    throw new Error('Invalid student credentials');
                }
            } else {
                if (username === 'school' && password === 'admin123') {
                    this.currentUser = {
                        id: '1',
                        name: 'Delhi Public School',
                        username: username,
                        userType: 'school'
                    };
                    this.showNotification('School admin login successful!', 'success');
                    await this.loadSchoolApplication();
                } else {
                    throw new Error('Invalid school credentials');
                }
            }
        } catch (error) {
            this.showNotification(error.message, 'error');
            this.shakeElement(form);
        } finally {
            this.hideLoading(form.querySelector('.btn'));
        }
    }

    async handleAssignmentCreation(form) {
        const formData = new FormData(form);
        
        this.showLoading(form.querySelector('.btn'));
        
        try {
            await this.delay(1000);
            
            const assignment = {
                title: formData.get('title'),
                subject: formData.get('subject'),
                target: formData.get('target'),
                contentType: formData.get('contentType'),
                dueDate: formData.get('dueDate')
            };
            
            this.showNotification('Assignment created successfully!', 'success');
            this.closeAllModals();
            this.refreshCurrentModule();
            
        } catch (error) {
            this.showNotification('Error creating assignment', 'error');
        } finally {
            this.hideLoading(form.querySelector('.btn'));
        }
    }

    async handleCommunicationSend(form) {
        const formData = new FormData(form);
        
        this.showLoading(form.querySelector('.btn'));
        
        try {
            await this.delay(1200);
            
            const message = {
                title: formData.get('title'),
                content: formData.get('content'),
                target: formData.get('target'),
                priority: formData.get('priority')
            };
            
            this.showNotification('Message sent successfully!', 'success');
            this.closeAllModals();
            this.refreshCurrentModule();
            
        } catch (error) {
            this.showNotification('Error sending message', 'error');
        } finally {
            this.hideLoading(form.querySelector('.btn'));
        }
    }

    // UI Enhancement Methods
    showLoading(element) {
        if (element) {
            element.classList.add('loading');
            element.disabled = true;
            element.originalText = element.textContent;
            element.textContent = 'Loading...';
        }
    }

    hideLoading(element) {
        if (element) {
            element.classList.remove('loading');
            element.disabled = false;
            element.textContent = element.originalText || element.textContent;
        }
    }

    shakeElement(element) {
        element.classList.add('error-shake');
        setTimeout(() => element.classList.remove('error-shake'), 500);
    }

    pulseElement(element) {
        element.classList.add('success-animation');
        setTimeout(() => element.classList.remove('success-animation'), 600);
    }

    // Modal Management
    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            modal.classList.add('show');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        }
    }

    // Navigation Enhancement
    focusOnNavigation() {
        const firstNavItem = document.querySelector('.nav-item');
        if (firstNavItem) firstNavItem.focus();
    }

    focusOnSearch() {
        const searchInput = document.querySelector('input[type="search"], input[placeholder*="search"]');
        if (searchInput) searchInput.focus();
    }

    showKeyboardShortcuts() {
        const shortcuts = `
            <h3>Keyboard Shortcuts</h3>
            <ul style="list-style: none; padding: 0;">
                <li><kbd>Ctrl/Cmd + H</kbd> - Show this help</li>
                <li><kbd>Ctrl/Cmd + N</kbd> - Focus navigation</li>
                <li><kbd>Ctrl/Cmd + /</kbd> - Focus search</li>
                <li><kbd>Escape</kbd> - Close modals</li>
            </ul>
        `;
        
        this.showModal('Keyboard Shortcuts', shortcuts);
    }

    showModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2>${title}</h2>
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
    }

    // Data Management
    async loadStudentApplication() {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('app-container').style.display = 'block';
        
        document.getElementById('user-display').textContent = 
            `${this.currentUser.name}, Class ${this.currentUser.class_level} CBSE`;
        
        this.loadStudentSidebar();
        await this.loadModule('home', 'student');
    }

    async loadSchoolApplication() {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('app-container').style.display = 'block';
        
        document.getElementById('user-display').textContent = 
            `${this.currentUser.name} - School Admin`;
        
        this.loadSchoolSidebar();
        await this.loadModule('dashboard', 'school');
    }

    loadStudentSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.innerHTML = `
            <div class="nav-item active" data-module="home" tabindex="0">
                <i class="fas fa-home"></i> Home Dashboard
            </div>
            <div class="nav-item" data-module="learning" tabindex="0">
                <i class="fas fa-book-open"></i> Learning Center
            </div>
            <div class="nav-item" data-module="assignments" tabindex="0">
                <i class="fas fa-tasks"></i> My Assignments
            </div>
            <div class="nav-item" data-module="progress" tabindex="0">
                <i class="fas fa-chart-line"></i> My Progress
            </div>
            <div class="nav-item" data-module="diagnosis" tabindex="0">
                <i class="fas fa-stethoscope"></i> Diagnosis & Remedial
            </div>
            <div class="nav-item" data-module="certifications" tabindex="0">
                <i class="fas fa-certificate"></i> My Certifications
            </div>
            <div class="nav-item" data-module="communication" tabindex="0">
                <i class="fas fa-envelope"></i> Messages
            </div>
            <div class="nav-item" data-module="practice" tabindex="0">
                <i class="fas fa-dumbbell"></i> Practice Tests
            </div>
        `;
        
        this.attachNavEventListeners();
    }

    loadSchoolSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.innerHTML = `
            <div class="nav-item active" data-module="dashboard" tabindex="0">
                <i class="fas fa-tachometer-alt"></i> School Dashboard
            </div>
            <div class="nav-item" data-module="students" tabindex="0">
                <i class="fas fa-users"></i> Student Management
            </div>
            <div class="nav-item" data-module="performance" tabindex="0">
                <i class="fas fa-chart-bar"></i> Performance Analytics
            </div>
            <div class="nav-item" data-module="assignments" tabindex="0">
                <i class="fas fa-clipboard-list"></i> Assignment Center
            </div>
            <div class="nav-item" data-module="communication" tabindex="0">
                <i class="fas fa-bullhorn"></i> Communication Hub
            </div>
            <div class="nav-item" data-module="certifications" tabindex="0">
                <i class="fas fa-award"></i> Certifications
            </div>
            <div class="nav-item" data-module="classes" tabindex="0">
                <i class="fas fa-chalkboard"></i> Class Management
            </div>
            <div class="nav-item" data-module="reports" tabindex="0">
                <i class="fas fa-file-alt"></i> Reports & Insights
            </div>
        `;
        
        this.attachNavEventListeners();
    }

    attachNavEventListeners() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const module = item.getAttribute('data-module');
                this.switchModule(module);
            });
            
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const module = item.getAttribute('data-module');
                    this.switchModule(module);
                }
            });
        });
    }

    switchModule(module) {
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.querySelector(`[data-module="${module}"]`).classList.add('active');
        
        this.currentModule = module;
        this.loadModule(module, this.currentUser.userType);
        
        // Add navigation animation
        this.animateContentTransition();
    }

    animateContentTransition() {
        const contentArea = document.getElementById('content-area');
        contentArea.style.opacity = '0';
        contentArea.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            contentArea.style.transition = 'all 0.3s ease';
            contentArea.style.opacity = '1';
            contentArea.style.transform = 'translateY(0)';
        }, 150);
    }

    async loadModule(module, userType) {
        const contentArea = document.getElementById('content-area');
        contentArea.innerHTML = '<div class="spinner"></div>';
        
        // Simulate loading delay for better UX
        await this.delay(300);
        
        if (userType === 'student') {
            contentArea.innerHTML = this.getStudentModuleContent(module);
        } else {
            contentArea.innerHTML = this.getSchoolModuleContent(module);
        }
        
        this.initializeModuleFeatures(module);
    }

    // Interactive Features
    initializeModuleFeatures(module) {
        // Initialize charts if present
        this.initializeCharts();
        
        // Initialize interactive elements
        this.initializeInteractiveElements();
        
        // Initialize tooltips
        this.initializeTooltips();
        
        // Auto-save functionality
        this.initializeAutoSave();
    }

    initializeCharts() {
        // Performance Chart
        const performanceChart = document.getElementById('performanceChart');
        if (performanceChart) {
            this.createPerformanceChart(performanceChart);
        }
        
        // Progress Chart
        const progressChart = document.getElementById('progressChart');
        if (progressChart) {
            this.createProgressChart(progressChart);
        }
        
        // School Dashboard Chart
        const schoolChart = document.getElementById('schoolPerformanceChart');
        if (schoolChart) {
            this.createSchoolChart(schoolChart);
        }
    }

    createPerformanceChart(ctx) {
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi'],
                datasets: [{
                    label: 'Your Performance',
                    data: [92, 87, 78, 85, 81],
                    backgroundColor: 'rgba(67, 97, 238, 0.2)',
                    borderColor: 'rgba(67, 97, 238, 1)',
                    pointBackgroundColor: 'rgba(67, 97, 238, 1)'
                }, {
                    label: 'Class Average',
                    data: [78, 76, 82, 79, 77],
                    backgroundColor: 'rgba(114, 9, 183, 0.2)',
                    borderColor: 'rgba(114, 9, 183, 1)',
                    pointBackgroundColor: 'rgba(114, 9, 183, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createProgressChart(ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Study Hours',
                    data: [25, 32, 28, 35, 42, 38],
                    borderColor: 'rgba(67, 97, 238, 1)',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createSchoolChart(ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Excellent (90%+)', 'Good (75-89%)', 'Average (60-74%)', 'Needs Improvement (<60%)'],
                datasets: [{
                    data: [45, 128, 52, 20],
                    backgroundColor: ['#4cc9f0', '#4361ee', '#f9c74f', '#f94144']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    initializeInteractiveElements() {
        // Progress bars animation
        document.querySelectorAll('.progress-fill').forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
        
        // Hover effects for cards
        document.querySelectorAll('.stat-card, .subject-card, .info-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }

    initializeTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(element => {
            element.classList.add('tooltip');
            
            const tooltipText = document.createElement('span');
            tooltipText.className = 'tooltiptext';
            tooltipText.textContent = element.getAttribute('data-tooltip');
            
            element.appendChild(tooltipText);
        });
    }

    initializeAutoSave() {
        // Auto-save form data
        document.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('input', () => {
                this.saveFormData(input);
            });
        });
    }

    saveFormData(input) {
        const formId = input.closest('form')?.id;
        if (formId) {
            const data = localStorage.getItem(`form_${formId}`) || '{}';
            const formData = JSON.parse(data);
            formData[input.name || input.id] = input.value;
            localStorage.setItem(`form_${formId}`, JSON.stringify(formData));
        }
    }

    // Content Generation Methods
    getStudentModuleContent(module) {
        // Return content based on module
        switch(module) {
            case 'home': return this.getStudentHomeContent();
            case 'learning': return this.getStudentLearningContent();
            case 'assignments': return this.getStudentAssignmentsContent();
            case 'progress': return this.getStudentProgressContent();
            case 'diagnosis': return this.getStudentDiagnosisContent();
            case 'certifications': return this.getStudentCertificationsContent();
            case 'communication': return this.getStudentCommunicationContent();
            case 'practice': return this.getStudentPracticeContent();
            default: return this.getStudentHomeContent();
        }
    }

    getSchoolModuleContent(module) {
        switch(module) {
            case 'dashboard': return this.getSchoolDashboardContent();
            case 'students': return this.getSchoolStudentsContent();
            case 'performance': return this.getSchoolPerformanceContent();
            case 'assignments': return this.getSchoolAssignmentsContent();
            case 'communication': return this.getSchoolCommunicationContent();
            case 'certifications': return this.getSchoolCertificationsContent();
            case 'classes': return this.getSchoolClassesContent();
            case 'reports': return this.getSchoolReportsContent();
            default: return this.getSchoolDashboardContent();
        }
    }

    // Utility Methods
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    handleClicks(e) {
        const target = e.target;
        
        // Handle modal close clicks
        if (target.classList.contains('close')) {
            target.closest('.modal').style.display = 'none';
        }
        
        // Handle modal backdrop clicks
        if (target.classList.contains('modal')) {
            target.style.display = 'none';
        }
        
        // Handle user type selection
        if (target.classList.contains('user-type')) {
            this.selectUserType(target.textContent.toLowerCase());
        }
        
        // Handle logout
        if (target.id === 'logout-btn') {
            this.handleLogout();
        }
    }

    selectUserType(type) {
        this.currentUserType = type;
        document.querySelectorAll('.user-type').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`${type}-btn`).classList.add('active');
        
        const classSelect = document.getElementById('class-select');
        if (type === 'student') {
            classSelect.classList.add('show');
        } else {
            classSelect.classList.remove('show');
        }
    }

    handleLogout() {
        this.currentUser = null;
        document.getElementById('app-container').style.display = 'none';
        document.getElementById('login-page').style.display = 'flex';
        
        // Clear form and show success message
        document.getElementById('login-form').reset();
        this.showNotification('Logged out successfully!', 'success');
        
        // Clear saved session
        localStorage.removeItem('user_session');
    }

    handleResize() {
        // Responsive handling
        if (window.innerWidth < 768) {
            document.body.classList.add('mobile-view');
        } else {
            document.body.classList.remove('mobile-view');
        }
    }

    saveUserSession() {
        if (this.currentUser) {
            localStorage.setItem('user_session', JSON.stringify({
                user: this.currentUser,
                module: this.currentModule,
                timestamp: Date.now()
            }));
        }
    }

    refreshCurrentModule() {
        this.loadModule(this.currentModule, this.currentUser.userType);
    }

    // Additional content methods would go here...
    getStudentHomeContent() {
        return `
            <div class="module-header">
                <h2><i class="fas fa-home"></i> Welcome Back, ${this.currentUser.name}!</h2>
                <p>Your personalized CBSE Class ${this.currentUser.class_level} learning dashboard</p>
            </div>
            <!-- Rest of the content would be here -->
        `;
    }

    // ... other content methods
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.digitalBenchersApp = new DigitalBenchersApp();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DigitalBenchersApp;
}