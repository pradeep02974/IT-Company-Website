document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const jobListings = document.getElementById('jobListings');
    const modal = document.getElementById('jobModal');
    const closeModal = document.querySelector('.close-modal');
    const jobApplicationForm = document.getElementById('jobApplicationForm');
    const cvUpload = document.getElementById('cvUpload');
    const fileName = document.getElementById('fileName');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // State variables
    let jobs = [];
    let currentFilter = 'all';
    
    // Initialize the app
    init();
    
    function init() {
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
                    brief: 'Join our dynamic team as a React Developer and help us build cutting-edge web applications. As a key member, you will design and develop innovative solutions using modern technologies.',
                    requirements: [
                        '3+ years of work experience with React/Next JS.',
                        'Proficiency in JavaScript, including ES6+ features.',
                        'Strong understanding of React.js and its core principles.',
                        'Experience with popular React.js workflows (such as Redux or Context API).',
                        'Familiarity with RESTful APIs and asynchronous request handling.',
                        'Ability to translate UI/UX designs into high-quality code.',
                        'Knowledge of modern front-end build pipelines and tools.'
                    ],
                    responsibilities: [
                        'Develop and implement user interface components using React.js concepts and workflows such as Redux.',
                        'Build efficient, testable, and reusable React components and front-end libraries.',
                        'Translate designs, wireframes, and mockups into high-quality code.',
                        'Optimize components for maximum performance across a vast array of web-capable devices and browsers.',
                        'Collaborate with design teams to ensure the technical feasibility of UI/UX designs.'
                    ],
                    benefits: [
                        'Dynamic and collaborative work environment with talented peers.',
                        'Competitive salary and performance bonuses',
                        'Opportunities for professional development and growth.',
                        'Free daily lunches provided in-office for all team members',
                        'Comprehensive health insurance package'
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
                    brief: 'Join our team as a Python Developer and kick-start your career in backend development. You\'ll work alongside experienced team to build robust and scalable applications.',
                    requirements: [
                        '2+ years of experience with Python development.',
                        'Strong knowledge of Python web frameworks (Django, Flask).',
                        'Understanding of databases and SQL.',
                        'Experience with RESTful API development.',
                        'Familiarity with version control systems (Git).'
                    ],
                    responsibilities: [
                        'Develop and maintain backend services using Python.',
                        'Design and implement data storage solutions.',
                        'Create scalable and efficient APIs.',
                        'Collaborate with frontend developers to integrate user-facing elements.',
                        'Optimize applications for maximum speed and scalability.'
                    ],
                    benefits: [
                        'Flexible working hours',
                        'Remote work options',
                        'Competitive salary and bonuses',
                        'Continuous learning opportunities'
                    ]
                },
                {
                    id: 'flutter-developer',
                    title: 'Flutter Developer',
                    category: 'development',
                    functionalTitle: 'Mobile Team',
                    corporateTitle: 'Development',
                    vacancies: '1',
                    postDate: 'July 20, 2025',
                    brief: 'Join our team as a Flutter Developer and be at the forefront of mobile app development. You\'ll leverage your expertise in Dart and Flutter to create cross-platform applications.',
                    requirements: [
                        '2+ years of experience in mobile app development.',
                        'Proficiency in Dart programming language.',
                        'Experience with Flutter framework.',
                        'Knowledge of state management solutions.',
                        'Understanding of RESTful APIs.'
                    ],
                    responsibilities: [
                        'Develop cross-platform mobile applications using Flutter.',
                        'Implement clean and efficient code.',
                        'Work with designers to implement UI/UX.',
                        'Test and debug applications.',
                        'Publish apps to app stores.'
                    ],
                    benefits: [
                        'Creative and innovative environment',
                        'Latest tools and technologies',
                        'Health insurance',
                        'Team building activities'
                    ]
                },
                {
                    id: 'seo-expert',
                    title: 'Senior SEO Expert',
                    category: 'marketing',
                    functionalTitle: 'Marketing Team',
                    corporateTitle: 'Marketing',
                    vacancies: '1',
                    postDate: 'July 20, 2025',
                    brief: 'We are hiring a Senior SEO Expert to join our team. You\'ll develop and implement SEO strategies to improve our online presence and search engine rankings.',
                    requirements: [
                        '5+ years of SEO experience.',
                        'Deep knowledge of search algorithms.',
                        'Experience with SEO tools (Ahrefs, SEMrush, etc.).',
                        'Strong analytical skills.',
                        'Content optimization expertise.'
                    ],
                    responsibilities: [
                        'Develop and implement SEO strategies.',
                        'Perform keyword research.',
                        'Optimize website content.',
                        'Analyze SEO performance.',
                        'Stay updated with SEO trends.'
                    ],
                    benefits: [
                        'Performance bonuses',
                        'Flexible schedule',
                        'Professional development budget',
                        'Modern office space'
                    ]
                },
                {
                    id: 'digital-marketing',
                    title: 'Digital Marketing Manager',
                    category: 'marketing',
                    functionalTitle: 'Marketing Team',
                    corporateTitle: 'Marketing',
                    vacancies: '1',
                    postDate: 'July 20, 2025',
                    brief: 'Join our team as a Digital Marketing Manager and lead the digital marketing team. You\'ll leverage your expertise in Social Media and Search Engine Marketing to drive growth.',
                    requirements: [
                        '5+ years of digital marketing experience.',
                        'Expertise in social media marketing.',
                        'Knowledge of PPC and display advertising.',
                        'Analytical mindset.',
                        'Team leadership skills.'
                    ],
                    responsibilities: [
                        'Develop digital marketing strategies.',
                        'Manage marketing campaigns.',
                        'Lead the marketing team.',
                        'Analyze campaign performance.',
                        'Optimize marketing spend.'
                    ],
                    benefits: [
                        'Competitive salary + bonuses',
                        'Company car allowance',
                        'International travel opportunities',
                        'Generous vacation policy'
                    ]
                },
                {
                    id: 'hr-specialist',
                    title: 'HR Specialist',
                    category: 'hr',
                    functionalTitle: 'HR Team',
                    corporateTitle: 'Human Resources',
                    vacancies: '1',
                    postDate: 'July 20, 2025',
                    brief: 'We are looking for an HR Specialist to join our team and help us manage our most valuable asset - our people. You will be responsible for recruitment, employee relations, and HR administration.',
                    requirements: [
                        'Bachelor\'s degree in Human Resources or related field.',
                        '3+ years of HR experience.',
                        'Knowledge of labor laws and HR best practices.',
                        'Excellent communication and interpersonal skills.',
                        'Experience with HR software and tools.'
                    ],
                    responsibilities: [
                        'Manage recruitment and onboarding processes.',
                        'Handle employee relations and address concerns.',
                        'Maintain HR records and documentation.',
                        'Assist with performance management processes.',
                        'Coordinate training and development programs.'
                    ],
                    benefits: [
                        'Comprehensive benefits package',
                        'Professional development opportunities',
                        'Flexible work arrangements',
                        'Positive and supportive work environment'
                    ]
                },
                {
                    id: 'ui-ux-designer',
                    title: 'UI/UX Designer',
                    category: 'design',
                    functionalTitle: 'Design Team',
                    corporateTitle: 'Design',
                    vacancies: '2',
                    postDate: 'July 20, 2025',
                    brief: 'Join our creative team as a UI/UX Designer and help shape the user experience of our digital products. You\'ll work closely with developers and product managers to create intuitive and beautiful interfaces.',
                    requirements: [
                        '3+ years of UI/UX design experience.',
                        'Strong portfolio showcasing design skills.',
                        'Proficiency in design tools (Figma, Sketch, Adobe XD).',
                        'Understanding of user-centered design principles.',
                        'Experience with prototyping and user testing.'
                    ],
                    responsibilities: [
                        'Create wireframes, prototypes, and high-fidelity designs.',
                        'Conduct user research and usability testing.',
                        'Collaborate with developers to implement designs.',
                        'Maintain and evolve design systems.',
                        'Stay updated with design trends and best practices.'
                    ],
                    benefits: [
                        'Creative and collaborative environment',
                        'Latest design tools and resources',
                        'Flexible work schedule',
                        'Annual conference attendance budget'
                    ]
                }
            ];
            saveJobs();
        }
        
        renderJobListings();
        setupEventListeners();
    }
    
    function renderJobListings() {
        jobListings.innerHTML = '';
        
        const filteredJobs = currentFilter === 'all' 
            ? jobs 
            : jobs.filter(job => job.category === currentFilter);
        
        filteredJobs.forEach((job, index) => {
            const jobCard = document.createElement('div');
            jobCard.className = `job-card ${job.category}`;
            jobCard.dataset.job = job.id;
            jobCard.dataset.index = index;
            
            // Format the brief to show only first 150 characters
            const briefPreview = job.brief.length > 150 
                ? job.brief.substring(0, 150) + '...' 
                : job.brief;
            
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
                <p class="job-brief">${briefPreview}</p>
                <div class="job-actions">
                    <button class="view-details">View Details <i class="fas fa-arrow-right"></i></button>
                    <span class="job-type">Full-time</span>
                </div>
            `;
            jobListings.appendChild(jobCard);
            
            // Add animation delay based on index
            jobCard.style.animationDelay = `${0.1 * index}s`;
        });
        
        // Reattach event listeners for view details buttons
        document.querySelectorAll('.view-details').forEach(btn => {
            btn.addEventListener('click', function() {
                const jobCard = this.closest('.job-card');
                const jobIndex = jobCard.dataset.index;
                showJobDetails(jobIndex);
            });
        });
    }
    
    function showJobDetails(jobIndex) {
        const job = jobs[jobIndex];
        
        // Populate modal with job data
        document.getElementById('modalJobTitle').textContent = job.title;
        document.getElementById('functionalTitle').textContent = job.functionalTitle;
        document.getElementById('corporateTitle').textContent = job.corporateTitle;
        document.getElementById('jobVacancies').textContent = job.vacancies;
        document.getElementById('jobPostDate').textContent = job.postDate;
        
        // Set category-specific styling
        const jobDetails = document.querySelector('.job-details');
        const jobApply = document.querySelector('.job-apply');
        const hrDividers = document.querySelectorAll('.hr-divider');
        const jobSections = document.querySelectorAll('.job-section');
        const applyForm = document.querySelector('.apply-form');
        
        // Remove all category classes first
        jobDetails.classList.remove('marketing-section', 'hr-section', 'design-section');
        jobApply.classList.remove('marketing-form', 'hr-form', 'design-form');
        hrDividers.forEach(div => div.classList.remove('marketing-divider', 'hr-divider', 'design-divider'));
        jobSections.forEach(section => section.classList.remove('marketing-section', 'hr-section', 'design-section'));
        applyForm.classList.remove('marketing-form', 'hr-form', 'design-form');
        
        // Add appropriate category class
        if (job.category === 'marketing') {
            jobDetails.classList.add('marketing-section');
            jobApply.classList.add('marketing-form');
            hrDividers.forEach(div => div.classList.add('marketing-divider'));
            jobSections.forEach(section => section.classList.add('marketing-section'));
            applyForm.classList.add('marketing-form');
        } else if (job.category === 'hr') {
            jobDetails.classList.add('hr-section');
            jobApply.classList.add('hr-form');
            hrDividers.forEach(div => div.classList.add('hr-divider'));
            jobSections.forEach(section => section.classList.add('hr-section'));
            applyForm.classList.add('hr-form');
        } else if (job.category === 'design') {
            jobDetails.classList.add('design-section');
            jobApply.classList.add('design-form');
            hrDividers.forEach(div => div.classList.add('design-divider'));
            jobSections.forEach(section => section.classList.add('design-section'));
            applyForm.classList.add('design-form');
        }
        
        // Populate lists
        const populateList = (listId, items) => {
            const list = document.getElementById(listId);
            list.innerHTML = '';
            items.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                list.appendChild(li);
            });
        };
        
        populateList('requirementsList', job.requirements);
        populateList('responsibilitiesList', job.responsibilities);
        populateList('benefitsList', job.benefits);
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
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
        // Filter buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Set current filter
                currentFilter = this.dataset.filter;
                
                // Re-render job listings
                renderJobListings();
            });
        });
        
        // Close modal
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Show file name when file is selected
        cvUpload.addEventListener('change', function() {
            if (this.files.length > 0) {
                fileName.textContent = this.files[0].name;
            } else {
                fileName.textContent = 'No file chosen';
            }
        });
        
        // Form submission
        jobApplicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                coverLetter: document.getElementById('coverLetter').value,
                cv: cvUpload.files[0] ? cvUpload.files[0].name : 'No file uploaded',
                jobTitle: document.getElementById('modalJobTitle').textContent
            };
            
            // Here you would typically send the data to a server
            console.log('Application submitted:', formData);
            
            // Show success message
            showNotification(`Thank you for applying to ${formData.jobTitle}! We'll review your application soon.`, 'success');
            
            // Reset form
            this.reset();
            fileName.textContent = 'No file chosen';
            
            // Close modal
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
        
        // Share buttons functionality
        document.querySelectorAll('.share-icon').forEach(icon => {
            icon.addEventListener('click', function() {
                const action = this.querySelector('i').className;
                const jobTitle = document.getElementById('modalJobTitle').textContent;
                const currentUrl = window.location.href.split('?')[0] + `?job=${document.querySelector('.job-card[data-job]').getAttribute('data-job')}`;
                
                if (action.includes('fa-whatsapp')) {
                    window.open(`https://wa.me/?text=Check out this job opportunity: ${jobTitle} - ${currentUrl}`);
                } else if (action.includes('fa-linkedin-in')) {
                    window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(jobTitle)}`);
                } else if (action.includes('fa-link')) {
                    navigator.clipboard.writeText(currentUrl)
                        .then(() => showNotification('Link copied to clipboard!', 'success'))
                        .catch(err => console.error('Could not copy text: ', err));
                }
            });
        });
    }
});
///Whatsapp coneect form
// Form submission
jobApplicationForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        coverLetter: document.getElementById('coverLetter').value,
        cvFile: cvUpload.files[0],
        jobTitle: document.getElementById('modalJobTitle').textContent || 'Job Application'
    };

    let cvLink = 'No CV uploaded';
    
    // If CV file exists, upload it and get a link
    if (formData.cvFile) {
        try {
            // Here you would upload the file to your server
            // This is a placeholder - you need to implement actual file upload
            const uploadedFileUrl = await uploadFile(formData.cvFile);
            cvLink = uploadedFileUrl;
        } catch (error) {
            console.error('Error uploading CV:', error);
            cvLink = 'CV upload failed';
        }
    }

    // Prepare WhatsApp message
    const message = `Job Application for: ${formData.jobTitle}**` +
                   `Name: ${formData.name}*` +
                   `Email: ${formData.email}*` +
                   `Phone: ${formData.phone}*` +
                   `Address: ${formData.address}*` +
                   `CV: ${cvLink}*` +
                   `Cover Letter: ${formData.coverLetter}`;
    
    const whatsappURL = `https://wa.me/918005677079?text=${encodeURIComponent(message)}`;

    // Redirect to WhatsApp
    window.open(whatsappURL, '_blank');
});

// Placeholder function for file upload - you need to implement this
async function uploadFile(file) {
    // Implement your actual file upload logic here
    // This could be to your own server or a cloud storage service
    // Return the public URL of the uploaded file
    
    // Example using FormData (you would need an API endpoint)
    const formData = new FormData();
    formData.append('cv', file);
    
    const response = await fetch('/api/upload-cv', {
        method: 'POST',
        body: formData
    });
    
    const data = await response.json();
    return data.fileUrl;
}