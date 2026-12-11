
document.addEventListener("DOMContentLoaded", () => {

    console.log("Lena Beauty hazır!");

    // RANDEVU TARİHİ
    const dateInput = document.getElementById("appointmentDate");

    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }

    // WHATSAPP RANDEVU TALEBİ
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const service = document.getElementById("service").value;
            const date = document.getElementById("appointmentDate").value;
            const time = document.getElementById("appointmentTime").value;
            const note = document.getElementById("customerNote").value.trim();

            if (!name || !phone || !service || !date || !time) {
                alert("Lütfen tüm zorunlu alanları doldurun.");
                return;
            }

            const whatsappNumber = "905551606419";

            if (!/^90\d{10}$/.test(whatsappNumber)) {
                alert("WhatsApp numarası henüz ayarlanmamış.");
                return;
            }

            const message =
                "Merhaba Lena Beauty, randevu talebinde bulunmak istiyorum.\n\n" +
                "Ad Soyad: " + name + "\n" +
                "Telefon: " + phone + "\n" +
                "Hizmet: " + service + "\n" +
                "Tarih: " + date + "\n" +
                "Saat: " + time + "\n" +
                "Not: " + (note || "Yok");

            const url =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(message);

            window.open(url, "_blank");
        });
    }

    // LENA BEAUTY BİLGİ PENCERESİ
    const beautyModal = document.getElementById("beautyModal");

    if (beautyModal) {

        const modalImage = document.getElementById("modalImage");
        const modalTitle = document.getElementById("modalTitle");
        const modalDescription = document.getElementById("modalDescription");
        const modalClose = document.getElementById("modalClose");
        const modalBack = document.getElementById("modalBack");

        // TÜM TIKLANABİLİR GÖRSELLER
        document.querySelectorAll("[data-beauty]").forEach(item => {

            item.addEventListener("click", function() {

                modalImage.src = this.dataset.image;
                modalTitle.textContent = this.dataset.title;
                modalDescription.textContent = this.dataset.description;

                beautyModal.classList.add("active");
                document.body.style.overflow = "hidden";

            });

        });

        // KAPATMA BUTONU
        if (modalClose) {
            modalClose.addEventListener("click", closeModal);
        }

        if (modalBack) {
    modalBack.addEventListener("click", closeModal);
}

        // DIŞ ALANA TIKLAYINCA KAPAT
        beautyModal.addEventListener("click", function(event) {
            if (event.target === beautyModal) {
                closeModal();
            }
        });

        // ESC TUŞUYLA KAPAT
        document.addEventListener("keydown", function(event) {
            if (event.key === "Escape") {
                closeModal();
            }
        });

        function closeModal() {
            beautyModal.classList.remove("active");
            document.body.style.overflow = "";
        }
    }

});
