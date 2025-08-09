const appState = {
    currentView: 'view-landing',
    entActiveTab: 'ent-dashboard',
    custActiveTab: 'cus-dashboard'
};

function navigate(viewId) {
    ['view-landing', 'view-entrepreneur', 'view-customer'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(viewId).classList.remove('hidden');
}
