// CitizenConnect Store Management
const COMPLAINTS_KEY = 'citizenconnect_complaints';
const AUTH_KEY = 'citizenconnect_auth';

const categories = ["Noise", "Street/Sidewalk", "Sanitation", "Water System", "Parking", "Building/Housing"];
const boroughs = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"];
const statuses = ["Pending", "In Progress", "Resolved", "Closed"];

// Mock Data Generator
function generateMockData() {
    const mockData = [];
    for (let i = 1; i <= 32; i++) {
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        
        mockData.push({
            id: `SR-2025-${String(10000 + i).slice(1)}`,
            name: `Citizen ${i}`,
            email: `citizen${i}@example.com`,
            phone: `555-01${String(100 + i).slice(1)}`,
            category: categories[Math.floor(Math.random() * categories.length)],
            borough: boroughs[Math.floor(Math.random() * boroughs.length)],
            address: `${Math.floor(Math.random() * 900) + 100} ${['Main St', 'Broadway', '5th Ave', 'Park Ave'][Math.floor(Math.random() * 4)]}`,
            description: `Automated report for ${categories[Math.floor(Math.random() * categories.length)].toLowerCase()} issues in the neighborhood.`,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            createdAt: date.toISOString(),
            adminNotes: i % 5 === 0 ? "Under review by department head." : ""
        });
    }
    return mockData;
}

const store = {
    getComplaints: () => {
        const data = localStorage.getItem(COMPLAINTS_KEY);
        if (!data) {
            const initial = generateMockData();
            localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(data);
    },
    
    saveComplaint: (complaint) => {
        const complaints = store.getComplaints();
        const newComplaint = {
            ...complaint,
            id: `SR-2025-${String(Math.floor(Math.random() * 90000) + 10000)}`,
            status: 'Pending',
            createdAt: new Date().toISOString(),
            adminNotes: ""
        };
        complaints.unshift(newComplaint);
        localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
        return newComplaint;
    },
    
    updateComplaint: (id, updates) => {
        const complaints = store.getComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index !== -1) {
            complaints[index] = { ...complaints[index], ...updates };
            localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
        }
        return complaints[index];
    },
    
    deleteComplaint: (id) => {
        const complaints = store.getComplaints();
        const filtered = complaints.filter(c => c.id !== id);
        localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(filtered));
    },
    
    getStats: () => {
        const complaints = store.getComplaints();
        return {
            total: complaints.length,
            pending: complaints.filter(c => c.status === 'Pending').length,
            inProgress: complaints.filter(c => c.status === 'In Progress').length,
            resolved: complaints.filter(c => c.status === 'Resolved').length,
            closed: complaints.filter(c => c.status === 'Closed').length,
            avgResolutionTime: "4.2 Days" // Mock stat
        };
    },

    getAuth: () => {
        return JSON.parse(localStorage.getItem(AUTH_KEY)) || { isAuthenticated: false };
    },

    login: (user, pass) => {
        if (user === 'admin' && pass === 'admin123') {
            const auth = { isAuthenticated: true, user: 'admin' };
            localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
            return true;
        }
        return false;
    },

    logout: () => {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = '/admin/login';
    }
};

window.CitizenStore = store;
