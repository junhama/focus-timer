// Simple script for ledger-lite
document.addEventListener('DOMContentLoaded', () => {
    const donateButton = document.getElementById('donate-button');
    if (donateButton) {
        donateButton.addEventListener('click', () => {
            // Replace with actual Ko-fi URL
            window.open('https://ko-fi.com/yourusername', '_blank');
        });
    }
    
    // Placeholder for app content
    const contentDiv = document.getElementById('content');
    if (contentDiv) {
        contentDiv.innerHTML = `
            <h2>機能</h2>
            <ul>
                <li>シンプルな入出金記録</li>
                <li>月次サマリー</li>
                <li>データのエクスポート/インポート</li>
            </ul>
            <p>このアプリはPWA対応で、オフラインでも使用可能です。</p>
        `;
    }
});


// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('SW registered:', registration.scope);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
