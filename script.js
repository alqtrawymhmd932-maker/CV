 document.getElementById('download-btn').addEventListener('click', function () {
            // تحديد العنصر الذي نريد تحويله إلى PDF
            const element = document.getElementById('cv-content');

            // تهيئة الخيارات
            const options = {
                margin: 10,
                filename: 'السيرة_الذاتية_مطور_ويب.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // إنشاء PDF
            html2pdf().set(options)
            .from(element)
            .save();
        });