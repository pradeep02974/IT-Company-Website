document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const jobListings = document.getElementById('jobListings');
    const addJobBtn = document.getElementById('addJobBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const addJobModal = document.getElementById('addJobModal');
    const cancelAddJob = document.getElementById('cancelAddJob');
    const submitAddJob = document.getElementById('submitAddJob');
    const confirmModal = document.getElementById('confirmModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    const loginModal = document.getElementById('loginModal');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');
    const closeModalButtons = document.querySelectorAll('.close-modal');

    // State variables
    let jobs = [];
    let jobToDelete = null;
    let jobToEdit = null;

    // Initialize the app
    init();

    function init() {
        // Check if user is logged in
        const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
        
        if (!isLoggedIn) {
            loginModal.style.display = 'flex';
        } else {
            loadJobs();
        }

        setupEventListeners();
    }

    function loadJobs() {
        // Load jobs from localStorage or use default
        const savedJobs = localStorage.getItem('jobs');
        if (savedJobs) {
            jobs = JSON.parse(savedJobs);
        } else {
            // Default jobs data
            jobs = [
                {
                    id: 'react-developer',
                    title: 'React Developer',
                    category: 'development',
                    functionalTitle: 'Development Team',
                    corporateTitle: 'Development',
                    vacancies: '1',
                    postDate: 'July 20, 2025',
                    brief: 'Join our dynamic team as a React Developer and help us build cutting-edge web applications.',
                    requirements: [
                        '3+ years of work experience with React/Next JS.',
                        'Proficiency in JavaScript, including ES6+ features.',
                        'Strong understanding of React.js and its core principles.'
                    ],
                    responsibilities: [
                        'Develop and implement user interface components using React.js.',
                        'Build efficient, testable, and reusable React components.',
                        'Translate designs into high-quality code.'
                    ],
                    benefits: [
                        'Dynamic and collaborative work environment.',
                        'Competitive salary and performance bonuses',
                        'Opportunities for professional development.'
                    ]
                },
                {
                    id: 'python-developer',
                    title: 'Python Developer',
                    category: 'development',
                    functionalTitle: 'Development Team',
                    corporateTitle: 'Development',
                    vacancies: '2',
                    postDate: 'July 20, 2025',
                    brief: 'Join our team as a Python Developer and kick-start your career in backend development.',
                    requirements: [
                        '2+ years of experience with Python development.',
                        'Strong knowledge of Python web frameworks (Django, Flask).',
                        'Understanding of databases and SQL.'
                    ],
                    responsibilities: [
                        'Develop and maintain backend services using Python.',
                        'Design and implement data storage solutions.',
                        'Create scalable and efficient APIs.'
                    ],
                    benefits: [
                        'Flexible working hours',
                        'Remote work options',
                        'Competitive salary and bonuses'
                    ]
                }
            ];
            saveJobs();
        }
        
        renderJobListings();
    }

    function renderJobListings() {
        jobListings.innerHTML = '';
        
        jobs.forEach((job, index) => {
            const jobCard = document.createElement('div');
            jobCard.className = `job-card ${job.category}`;
            jobCard.dataset.job = job.id;
            jobCard.dataset.index = index;
            
            jobCard.innerHTML = `
                <div class="job-category">${job.category === 'development' ? 'Development' : 
                    job.category === 'marketing' ? 'Marketing' : 
                    job.category === 'hr' ? 'Human Resources' : 'Design'}</div>
                <h3 class="job-title">${job.title}</h3>
                <div class="job-meta">
                    <div class="job-meta-item">
                        <i class="fas fa-users"></i>
                        <span>${job.vacancies} vacancy</span>
                    </div>
                    <div class="job-meta-item">
                        <i class="far fa-calendar-alt"></i>
                        <span>Posted: ${job.postDate}</span>
                    </div>
                </div>
                <p class="job-brief">${job.brief}</p>
                <div class="job-actions">
                    <button class="edit-job-btn" data-index="${index}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-job-btn" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            jobListings.appendChild(jobCard);
            
            // Add animation delay based on index
            jobCard.style.animationDelay = `${0.1 * index}s`;
        });
        
        // Add event listeners for admin buttons
        document.querySelectorAll('.delete-job-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                jobToDelete = this.dataset.index;
                confirmModal.style.display = 'flex';
            });
        });
        
        document.querySelectorAll('.edit-job-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                jobToEdit = this.dataset.index;
                editJob(jobToEdit);
            });
        });
    }

    function editJob(jobIndex) {
        const job = jobs[jobIndex];
        
        // Populate the add job form with existing data
        document.getElementById('newJobTitle').value = job.title;
        document.getElementById('newJobCategory').value = job.category;
        document.getElementById('newJobFunctionalTitle').value = job.functionalTitle;
        document.getElementById('newJobVacancies').value = job.vacancies;
        document.getElementById('newJobBrief').value = job.brief;
        document.getElementById('newJobRequirements').value = job.requirements.join('\n');
        document.getElementById('newJobResponsibilities').value = job.responsibilities.join('\n');
        document.getElementById('newJobBenefits').value = job.benefits.join('\n');
        
        // Change the form title
        document.querySelector('#addJobModal h3').innerHTML = '<i class="fas fa-edit"></i> Edit Job';
        
        // Show the modal
        addJobModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Change the submit button text
        submitAddJob.textContent = 'Update Job';
        
        // Store the job index being edited
        submitAddJob.dataset.editing = jobIndex;
    }

    function saveJobs() {
        localStorage.setItem('jobs', JSON.stringify(jobs));
    }

    function showNotification(message, type = 'success') {
        notificationMessage.textContent = message;
        notification.className = `notification ${type} show`;
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    function setupEventListeners() {
        // Admin login form
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            // In a real app, this would be a server-side check
            if (username === 'admin' && password === 'Agile@123.') {
                localStorage.setItem('adminLoggedIn', 'true');
                loginModal.style.display = 'none';
                showNotification('Login successful', 'success');
                loadJobs();
            } else {
                showNotification('Invalid credentials', 'error');
                this.classList.add('shake');
                setTimeout(() => {
                    this.classList.remove('shake');
                }, 500);
            }
        });
        
        // Logout button
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('adminLoggedIn');
            window.location.reload();
        });
        
        // Add job button
        addJobBtn.addEventListener('click', function() {
            // Reset the form
            document.getElementById('newJobTitle').value = '';
            document.getElementById('newJobCategory').value = '';
            document.getElementById('newJobFunctionalTitle').value = '';
            document.getElementById('newJobVacancies').value = '';
            document.getElementById('newJobBrief').value = '';
            document.getElementById('newJobRequirements').value = '';
            document.getElementById('newJobResponsibilities').value = '';
            document.getElementById('newJobBenefits').value = '';
            
            // Change the form title back to "Add New Job"
            document.querySelector('#addJobModal h3').innerHTML = '<i class="fas fa-plus-circle"></i> Add New Job';
            
            // Change the submit button text back to "Add Job"
            submitAddJob.textContent = 'Add Job';
            delete submitAddJob.dataset.editing;
            
            addJobModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
        
        // Close modals
        closeModalButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const modal = this.closest('.modal');
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === addJobModal) {
                addJobModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (event.target === confirmModal) {
                confirmModal.style.display = 'none';
            }
            if (event.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });
        
        // Cancel delete
        cancelDelete.addEventListener('click', function() {
            confirmModal.style.display = 'none';
            jobToDelete = null;
        });
        
        // Confirm delete
        confirmDelete.addEventListener('click', function() {
            if (jobToDelete !== null) {
                jobs.splice(jobToDelete, 1);
                saveJobs();
                renderJobListings();
                confirmModal.style.display = 'none';
                jobToDelete = null;
                showNotification('Job deleted successfully', 'success');
            }
        });
        
        // Cancel add job
        cancelAddJob.addEventListener('click', function() {
            addJobModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        // Submit add/edit job
        submitAddJob.addEventListener('click', function() {
            const title = document.getElementById('newJobTitle').value.trim();
            const category = document.getElementById('newJobCategory').value;
            const functionalTitle = document.getElementById('newJobFunctionalTitle').value.trim();
            const vacancies = document.getElementById('newJobVacancies').value.trim();
            const brief = document.getElementById('newJobBrief').value.trim();
            const requirements = document.getElementById('newJobRequirements').value.split('\n').filter(item => item.trim() !== '');
            const responsibilities = document.getElementById('newJobResponsibilities').value.split('\n').filter(item => item.trim() !== '');
            const benefits = document.getElementById('newJobBenefits').value.split('\n').filter(item => item.trim() !== '');
            
            if (!title || !category || !functionalTitle || !vacancies || !brief || 
                requirements.length === 0 || responsibilities.length === 0 || benefits.length === 0) {
                showNotification('Please fill all fields', 'error');
                return;
            }
            
            const jobData = {
                id: title.toLowerCase().replace(/\s+/g, '-'),
                title,
                category,
                functionalTitle,
                corporateTitle: category === 'development' ? 'Development' : 
                                 category === 'marketing' ? 'Marketing' :
                                 category === 'hr' ? 'Human Resources' : 'Design',
                vacancies,
                postDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                brief,
                requirements,
                responsibilities,
                benefits
            };
            
            // Check if we're editing an existing job
            if (this.dataset.editing !== undefined) {
                // Update existing job
                jobs[this.dataset.editing] = jobData;
                showNotification('Job updated successfully', 'success');
            } else {
                // Add new job
                jobs.unshift(jobData);
                showNotification('Job added successfully', 'success');
            }
            
            saveJobs();
            renderJobListings();
            addJobModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Reset form
            document.getElementById('newJobTitle').value = '';
            document.getElementById('newJobCategory').value = '';
            document.getElementById('newJobFunctionalTitle').value = '';
            document.getElementById('newJobVacancies').value = '';
            document.getElementById('newJobBrief').value = '';
            document.getElementById('newJobRequirements').value = '';
            document.getElementById('newJobResponsibilities').value = '';
            document.getElementById('newJobBenefits').value = '';
            
            // Reset button text
            this.textContent = 'Add Job';
            delete this.dataset.editing;
        });
    }
});