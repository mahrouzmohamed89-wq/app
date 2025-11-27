// Sample Data
let appointments = [
    {
        id: 1,
        clientId: 1,
        clientName: "أحمد محمد",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        service: "استشارة",
        date: "2024-01-15",
        time: "09:00",
        duration: 60,
        status: "confirmed",
        notes: "استشارة أولى للمريض"
    },
    {
        id: 2,
        clientId: 2,
        clientName: "فاطمة أحمد",
        clientAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        service: "علاج",
        date: "2024-01-15",
        time: "10:30",
        duration: 90,
        status: "pending",
        notes: "جلسة علاج طبيعي"
    },
    {
        id: 3,
        clientId: 3,
        clientName: "محمد علي",
        clientAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        service: "فحص",
        date: "2024-01-15",
        time: "14:00",
        duration: 30,
        status: "completed",
        notes: "فحص دوري شامل"
    },
    {
        id: 4,
        clientId: 4,
        clientName: "سارة خالد",
        clientAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        service: "استشارة",
        date: "2024-01-16",
        time: "11:00",
        duration: 60,
        status: "confirmed",
        notes: "متابعة حالة سابقة"
    },
    {
        id: 5,
        clientId: 5,
        clientName: "عمر حسن",
        clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        service: "جراحة",
        date: "2024-01-17",
        time: "08:00",
        duration: 120,
        status: "confirmed",
        notes: "عملية جراحية بسيطة"
    }
];

let clients = [
    {
        id: 1,
        name: "أحمد محمد",
        phone: "+966501234567",
        email: "ahmed@example.com",
        age: 35,
        address: "الرياض، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 12,
        lastVisit: "2024-01-10",
        notes: "مريض منتظم، لا توجد حساسية معروفة"
    },
    {
        id: 2,
        name: "فاطمة أحمد",
        phone: "+966507654321",
        email: "fatima@example.com",
        age: 28,
        address: "جدة، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 8,
        lastVisit: "2024-01-08",
        notes: "حساسية من البنسلين"
    },
    {
        id: 3,
        name: "محمد علي",
        phone: "+966509876543",
        email: "mohammed@example.com",
        age: 42,
        address: "الدمام، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 15,
        lastVisit: "2024-01-12",
        notes: "مريض سكري، يحتاج متابعة دورية"
    },
    {
        id: 4,
        name: "سارة خالد",
        phone: "+966502468135",
        email: "sara@example.com",
        age: 31,
        address: "مكة المكرمة، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 6,
        lastVisit: "2024-01-05",
        notes: "حامل في الشهر السادس"
    },
    {
        id: 5,
        name: "عمر حسن",
        phone: "+966508642097",
        email: "omar@example.com",
        age: 25,
        address: "المدينة المنورة، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 3,
        lastVisit: "2024-01-03",
        notes: "مريض جديد، لا توجد تاريخ مرضي"
    },
    {
        id: 6,
        name: "نورا عبدالله",
        phone: "+966503691472",
        email: "nora@example.com",
        age: 29,
        address: "الطائف، المملكة العربية السعودية",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
        totalAppointments: 9,
        lastVisit: "2024-01-07",
        notes: "تعاني من ضغط الدم المرتفع"
    }
];

let galleryImages = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop",
        title: "غرفة الاستقبال",
        description: "منطقة استقبال مريحة ومجهزة بأحدث المعدات",
        category: "clinic"
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
        title: "غرفة الفحص",
        description: "غرفة فحص حديثة ومعقمة",
        category: "clinic"
    },
    {
        id: 3,
        url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
        title: "جهاز الأشعة",
        description: "أحدث أجهزة الأشعة التشخيصية",
        category: "equipment"
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop",
        title: "المختبر",
        description: "مختبر مجهز بأحدث التقنيات",
        category: "equipment"
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop",
        title: "الطاقم الطبي",
        description: "فريق طبي متخصص وذو خبرة عالية",
        category: "staff"
    },
    {
        id: 6,
        url: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop",
        title: "غرفة العمليات",
        description: "غرفة عمليات مجهزة بأعلى معايير السلامة",
        category: "services"
    },
    {
        id: 7,
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
        title: "قسم الطوارئ",
        description: "قسم طوارئ يعمل على مدار الساعة",
        category: "services"
    },
    {
        id: 8,
        url: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop",
        title: "صالة الانتظار",
        description: "صالة انتظار مريحة ومكيفة",
        category: "clinic"
    },
    {
        id: 9,
        url: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop",
        title: "معدات التشخيص",
        description: "أحدث معدات التشخيص الطبي",
        category: "equipment"
    },
    {
        id: 10,
        url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop",
        title: "الممرضات",
        description: "طاقم تمريض مدرب ومؤهل",
        category: "staff"
    },
    {
        id: 11,
        url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
        title: "العلاج الطبيعي",
        description: "قسم العلاج الطبيعي والتأهيل",
        category: "services"
    },
    {
        id: 12,
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
        title: "عيادة الأطفال",
        description: "عيادة مخصصة للأطفال",
        category: "services"
    }
];

// Current state
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
let currentImageIndex = 0;
let filteredImages = [...galleryImages];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    updateCurrentDate();
    renderDashboard();
    renderCalendar();
    renderAppointments();
    renderClients();
    renderGallery();
    populateClientSelect();
    setupGalleryFilters();
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Dashboard
function updateCurrentDate() {
    const dateElement = document.getElementById('current-date');
    const today = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateElement.textContent = today.toLocaleDateString('ar-SA', options);
}

function renderDashboard() {
    renderTodaySchedule();
    updateStats();
}

function renderTodaySchedule() {
    const scheduleContainer = document.getElementById('today-schedule');
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(apt => apt.date === today);
    
    if (todayAppointments.length === 0) {
        scheduleContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">لا توجد مواعيد اليوم</p>';
        return;
    }
    
    scheduleContainer.innerHTML = todayAppointments.map(appointment => `
        <div class="schedule-item" onclick="showAppointmentDetails(${appointment.id})">
            <div class="schedule-time">${appointment.time}</div>
            <div class="schedule-client">
                <h4>${appointment.clientName}</h4>
                <p>${appointment.service}</p>
            </div>
            <div class="schedule-status status-${appointment.status}">
                ${getStatusText(appointment.status)}
            </div>
        </div>
    `).join('');
}

function updateStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(apt => apt.date === today).length;
    
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    const weekAppointments = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= weekStart && aptDate <= weekEnd;
    }).length;
    
    const activeAppointments = appointments.filter(apt => apt.status === 'confirmed').length;
    
    document.getElementById('today-appointments').textContent = todayAppointments;
    document.getElementById('week-appointments').textContent = weekAppointments;
    document.getElementById('total-clients').textContent = clients.length;
    document.getElementById('active-sites').textContent = activeAppointments;
}

// Calendar
function renderCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    const monthYearElement = document.getElementById('calendar-month-year');
    
    const monthNames = [
        'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    monthYearElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    let calendarHTML = '';
    
    // Days of week headers
    const dayHeaders = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    dayHeaders.forEach(day => {
        calendarHTML += `<div class="calendar-day header">${day}</div>`;
    });
    
    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarHTML += '<div class="calendar-day other-month"></div>';
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayAppointments = appointments.filter(apt => apt.date === dateString);
        const isToday = dateString === new Date().toISOString().split('T')[0];
        
        let dayClass = 'calendar-day';
        if (isToday) dayClass += ' today';
        if (dayAppointments.length > 0) dayClass += ' has-appointments';
        
        const appointmentDots = dayAppointments.map(() => '<span class="appointment-dot"></span>').join('');
        
        calendarHTML += `
            <div class="${dayClass}" onclick="showDayAppointments('${dateString}')">
                <div class="day-number">${day}</div>
                <div class="appointment-dots">${appointmentDots}</div>
            </div>
        `;
    }
    
    calendarGrid.innerHTML = calendarHTML;
}

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

function showDayAppointments(date) {
    const dayAppointments = appointments.filter(apt => apt.date === date);
    if (dayAppointments.length > 0) {
        alert(`مواعيد يوم ${date}:\n${dayAppointments.map(apt => `${apt.time} - ${apt.clientName} (${apt.service})`).join('\n')}`);
    } else {
        alert('لا توجد مواعيد في هذا اليوم');
    }
}

// Appointments
function renderAppointments() {
    const appointmentsList = document.getElementById('appointments-list');
    
    appointmentsList.innerHTML = appointments.map(appointment => `
        <div class="appointment-card" onclick="showAppointmentDetails(${appointment.id})">
            <div class="appointment-avatar">
                <img src="${appointment.clientAvatar}" alt="${appointment.clientName}">
            </div>
            <div class="appointment-info">
                <h4>${appointment.clientName}</h4>
                <div class="appointment-meta">
                    <span><i class="fas fa-calendar"></i> ${appointment.date}</span>
                    <span><i class="fas fa-clock"></i> ${appointment.time}</span>
                    <span><i class="fas fa-stethoscope"></i> ${appointment.service}</span>
                </div>
            </div>
            <div class="appointment-status">
                <span class="status-badge status-${appointment.status}">
                    ${getStatusText(appointment.status)}
                </span>
            </div>
            <div class="appointment-actions">
                <button class="action-btn btn-edit" onclick="event.stopPropagation(); editAppointment(${appointment.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn btn-complete" onclick="event.stopPropagation(); completeAppointment(${appointment.id})">
                    <i class="fas fa-check"></i>
                </button>
                <button class="action-btn btn-delete" onclick="event.stopPropagation(); deleteAppointment(${appointment.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function getStatusText(status) {
    const statusTexts = {
        'confirmed': 'مؤكد',
        'pending': 'في الانتظار',
        'completed': 'مكتمل',
        'cancelled': 'ملغي'
    };
    return statusTexts[status] || status;
}

function filterAppointments() {
    const statusFilter = document.getElementById('status-filter').value;
    const serviceFilter = document.getElementById('service-filter').value;
    const dateFilter = document.getElementById('date-filter').value;
    
    let filtered = appointments;
    
    if (statusFilter) {
        filtered = filtered.filter(apt => apt.status === statusFilter);
    }
    
    if (serviceFilter) {
        filtered = filtered.filter(apt => apt.service === serviceFilter);
    }
    
    if (dateFilter) {
        filtered = filtered.filter(apt => apt.date === dateFilter);
    }
    
    renderFilteredAppointments(filtered);
}

function searchAppointments() {
    const searchTerm = document.getElementById('search-appointments').value.toLowerCase();
    const filtered = appointments.filter(apt => 
        apt.clientName.toLowerCase().includes(searchTerm) ||
        apt.service.toLowerCase().includes(searchTerm) ||
        apt.notes.toLowerCase().includes(searchTerm)
    );
    renderFilteredAppointments(filtered);
}

function renderFilteredAppointments(filtered) {
    const appointmentsList = document.getElementById('appointments-list');
    
    if (filtered.length === 0) {
        appointmentsList.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">لا توجد مواعيد تطابق البحث</p>';
        return;
    }
    
    appointmentsList.innerHTML = filtered.map(appointment => `
        <div class="appointment-card" onclick="showAppointmentDetails(${appointment.id})">
            <div class="appointment-avatar">
                <img src="${appointment.clientAvatar}" alt="${appointment.clientName}">
            </div>
            <div class="appointment-info">
                <h4>${appointment.clientName}</h4>
                <div class="appointment-meta">
                    <span><i class="fas fa-calendar"></i> ${appointment.date}</span>
                    <span><i class="fas fa-clock"></i> ${appointment.time}</span>
                    <span><i class="fas fa-stethoscope"></i> ${appointment.service}</span>
                </div>
            </div>
            <div class="appointment-status">
                <span class="status-badge status-${appointment.status}">
                    ${getStatusText(appointment.status)}
                </span>
            </div>
            <div class="appointment-actions">
                <button class="action-btn btn-edit" onclick="event.stopPropagation(); editAppointment(${appointment.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn btn-complete" onclick="event.stopPropagation(); completeAppointment(${appointment.id})">
                    <i class="fas fa-check"></i>
                </button>
                <button class="action-btn btn-delete" onclick="event.stopPropagation(); deleteAppointment(${appointment.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Clients
function renderClients() {
    const clientsGrid = document.getElementById('clients-grid');
    
    clientsGrid.innerHTML = clients.map(client => `
        <div class="client-card" onclick="showClientDetails(${client.id})">
            <div class="client-avatar">
                <img src="${client.avatar}" alt="${client.name}">
            </div>
            <div class="client-info">
                <h4>${client.name}</h4>
                <div class="client-contact">
                    <p><i class="fas fa-phone"></i> ${client.phone}</p>
                    <p><i class="fas fa-envelope"></i> ${client.email}</p>
                </div>
                <div class="client-stats">
                    <div class="client-stat">
                        <strong>${client.totalAppointments}</strong>
                        <span>موعد</span>
                    </div>
                    <div class="client-stat">
                        <strong>${client.age}</strong>
                        <span>سنة</span>
                    </div>
                    <div class="client-stat">
                        <strong>${client.lastVisit}</strong>
                        <span>آخر زيارة</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function searchClients() {
    const searchTerm = document.getElementById('search-clients').value.toLowerCase();
    const filtered = clients.filter(client => 
        client.name.toLowerCase().includes(searchTerm) ||
        client.phone.includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm)
    );
    renderFilteredClients(filtered);
}

function renderFilteredClients(filtered) {
    const clientsGrid = document.getElementById('clients-grid');
    
    if (filtered.length === 0) {
        clientsGrid.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">لا توجد عملاء يطابقون البحث</p>';
        return;
    }
    
    clientsGrid.innerHTML = filtered.map(client => `
        <div class="client-card" onclick="showClientDetails(${client.id})">
            <div class="client-avatar">
                <img src="${client.avatar}" alt="${client.name}">
            </div>
            <div class="client-info">
                <h4>${client.name}</h4>
                <div class="client-contact">
                    <p><i class="fas fa-phone"></i> ${client.phone}</p>
                    <p><i class="fas fa-envelope"></i> ${client.email}</p>
                </div>
                <div class="client-stats">
                    <div class="client-stat">
                        <strong>${client.totalAppointments}</strong>
                        <span>موعد</span>
                    </div>
                    <div class="client-stat">
                        <strong>${client.age}</strong>
                        <span>سنة</span>
                    </div>
                    <div class="client-stat">
                        <strong>${client.lastVisit}</strong>
                        <span>آخر زيارة</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Gallery
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    
    galleryGrid.innerHTML = filteredImages.map((image, index) => `
        <div class="gallery-item" onclick="openImageViewer(${index})">
            <div class="gallery-image">
                <img src="${image.url}" alt="${image.title}">
            </div>
            <div class="gallery-info">
                <h4>${image.title}</h4>
                <p>${image.description}</p>
            </div>
        </div>
    `).join('');
}

function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-filter');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            filterGallery(category);
        });
    });
}

function filterGallery(category) {
    if (category === 'all') {
        filteredImages = [...galleryImages];
    } else {
        filteredImages = galleryImages.filter(image => image.category === category);
    }
    renderGallery();
}

function openImageViewer(index) {
    currentImageIndex = index;
    const modal = document.getElementById('image-viewer-modal');
    const image = document.getElementById('viewer-image');
    
    image.src = filteredImages[currentImageIndex].url;
    modal.classList.add('active');
}

function closeImageViewer() {
    const modal = document.getElementById('image-viewer-modal');
    modal.classList.remove('active');
}

function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    document.getElementById('viewer-image').src = filteredImages[currentImageIndex].url;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    document.getElementById('viewer-image').src = filteredImages[currentImageIndex].url;
}

// Modal Functions
function openAddAppointmentModal() {
    const modal = document.getElementById('add-appointment-modal');
    modal.classList.add('active');
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointment-date').value = today;
}

function closeAddAppointmentModal() {
    const modal = document.getElementById('add-appointment-modal');
    modal.classList.remove('active');
    document.getElementById('add-appointment-form').reset();
}

function openAddClientModal() {
    const modal = document.getElementById('add-client-modal');
    modal.classList.add('active');
}

function closeAddClientModal() {
    const modal = document.getElementById('add-client-modal');
    modal.classList.remove('active');
    document.getElementById('add-client-form').reset();
}

function populateClientSelect() {
    const clientSelect = document.getElementById('appointment-client');
    clientSelect.innerHTML = '<option value="">اختر العميل</option>' +
        clients.map(client => `<option value="${client.id}">${client.name}</option>`).join('');
}

// Form Handlers
function addAppointment(event) {
    event.preventDefault();
    
    const clientId = parseInt(document.getElementById('appointment-client').value);
    const client = clients.find(c => c.id === clientId);
    const service = document.getElementById('appointment-service').value;
    const date = document.getElementById('appointment-date').value;
    const time = document.getElementById('appointment-time').value;
    const duration = parseInt(document.getElementById('appointment-duration').value);
    const notes = document.getElementById('appointment-notes').value;
    
    const newAppointment = {
        id: appointments.length + 1,
        clientId: clientId,
        clientName: client.name,
        clientAvatar: client.avatar,
        service: service,
        date: date,
        time: time,
        duration: duration,
        status: 'pending',
        notes: notes
    };
    
    appointments.push(newAppointment);
    
    // Update displays
    renderAppointments();
    renderDashboard();
    renderCalendar();
    
    closeAddAppointmentModal();
    alert('تم إضافة الموعد بنجاح!');
}

function addClient(event) {
    event.preventDefault();
    
    const name = document.getElementById('client-name').value;
    const phone = document.getElementById('client-phone').value;
    const email = document.getElementById('client-email').value;
    const age = parseInt(document.getElementById('client-age').value);
    const address = document.getElementById('client-address').value;
    const notes = document.getElementById('client-notes').value;
    
    // Generate random avatar
    const avatars = [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    ];
    
    const newClient = {
        id: clients.length + 1,
        name: name,
        phone: phone,
        email: email,
        age: age,
        address: address,
        avatar: avatars[Math.floor(Math.random() * avatars.length)],
        totalAppointments: 0,
        lastVisit: new Date().toISOString().split('T')[0],
        notes: notes
    };
    
    clients.push(newClient);
    
    // Update displays
    renderClients();
    populateClientSelect();
    updateStats();
    
    closeAddClientModal();
    alert('تم إضافة العميل بنجاح!');
}

// Appointment Actions
function showAppointmentDetails(appointmentId) {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (!appointment) return;
    
    const modal = document.getElementById('appointment-details-modal');
    
    document.getElementById('modal-client-avatar').src = appointment.clientAvatar;
    document.getElementById('modal-client-name').textContent = appointment.clientName;
    document.getElementById('modal-appointment-service').textContent = appointment.service;
    document.getElementById('modal-appointment-date').textContent = appointment.date;
    document.getElementById('modal-appointment-time').textContent = appointment.time;
    document.getElementById('modal-appointment-status').textContent = getStatusText(appointment.status);
    document.getElementById('modal-appointment-status').className = `status-badge status-${appointment.status}`;
    document.getElementById('modal-appointment-notes').textContent = appointment.notes || 'لا توجد ملاحظات';
    
    modal.classList.add('active');
}

function closeAppointmentDetailsModal() {
    const modal = document.getElementById('appointment-details-modal');
    modal.classList.remove('active');
}

function editAppointment(appointmentId) {
    alert(`تعديل الموعد رقم ${appointmentId} - هذه الميزة قيد التطوير`);
}

function completeAppointment(appointmentId) {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
        appointment.status = 'completed';
        renderAppointments();
        renderDashboard();
        alert('تم تحديث حالة الموعد إلى مكتمل');
    }
}

function deleteAppointment(appointmentId) {
    if (confirm('هل أنت متأكد من حذف هذا الموعد؟')) {
        const index = appointments.findIndex(apt => apt.id === appointmentId);
        if (index > -1) {
            appointments.splice(index, 1);
            renderAppointments();
            renderDashboard();
            renderCalendar();
            alert('تم حذف الموعد بنجاح');
        }
    }
}

function confirmAppointment() {
    alert('تم تأكيد الموعد');
    closeAppointmentDetailsModal();
}

function rescheduleAppointment() {
    alert('إعادة جدولة الموعد - هذه الميزة قيد التطوير');
    closeAppointmentDetailsModal();
}

function cancelAppointment() {
    if (confirm('هل أنت متأكد من إلغاء هذا الموعد؟')) {
        alert('تم إلغاء الموعد');
        closeAppointmentDetailsModal();
    }
}

function showClientDetails(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) return;
    
    alert(`تفاصيل العميل:\nالاسم: ${client.name}\nالهاتف: ${client.phone}\nالبريد: ${client.email}\nالعمر: ${client.age}\nإجمالي المواعيد: ${client.totalAppointments}`);
}

function generateReport() {
    alert('تم إنشاء التقرير الشهري - هذه الميزة قيد التطوير');
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// Keyboard navigation for image viewer
document.addEventListener('keydown', function(event) {
    const imageViewer = document.getElementById('image-viewer-modal');
    if (imageViewer.classList.contains('active')) {
        if (event.key === 'ArrowLeft') {
            nextImage();
        } else if (event.key === 'ArrowRight') {
            previousImage();
        } else if (event.key === 'Escape') {
            closeImageViewer();
        }
    }
});
