document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('application-form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const selectedIncrease = document.getElementById('desired-increase').value;
            let paymentLink = '';

            switch (selectedIncrease) {
                case '5000':
                    paymentLink = 'https://checkout.korapay.com/pay/bVh2FpDOSyiFnWz';
                    break;
                case '10000':
                    paymentLink = 'https://checkout.korapay.com/pay/I5P6ktKu4ahzTnH';
                    break;
                case '15000':
                    paymentLink = 'https://checkout.korapay.com/pay/yEIebpY5eRGkgqz';
                    break;
                case '20000':
                    paymentLink = 'https://checkout.korapay.com/pay/dJ31Tj1FTYlnX87';
                    break;
                case '30000':
                    paymentLink = 'https://checkout.korapay.com/pay/MiGO6CxBWm3Vm3r';
                    break;
                case '40000':
                    paymentLink = 'https://checkout.korapay.com/pay/QFsHGfRDAxjvctP';
                    break;
                default:
                    alert('Please select a package.');
                    return;
            }

            window.location.href = paymentLink;
        });
    }
});