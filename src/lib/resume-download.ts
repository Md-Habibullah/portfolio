export const downloadResume = async () => {
    try {
        // Path to your resume in public folder
        const resumeUrl = '/public/documents/Md_Habibullah_Full_Stack_Web_Developer_Resume.pdf';

        // Create a temporary link element
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'Md_Habibullah_Full_Stack_Developer_Resume.pdf';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        // Add to DOM, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Optional: Track download (if you have analytics)
        console.log('Resume download initiated');

        return true;
    } catch (error) {
        console.error('Error downloading resume:', error);
        return false;
    }
};

// Alternative: If you want to open in new tab instead of download
export const viewResume = () => {
    window.open('/public/documents/Md_Habibullah_Full_Stack_Web_Developer_Resume.pdf', '_blank');
};