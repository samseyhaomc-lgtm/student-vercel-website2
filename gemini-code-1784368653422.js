// ទិន្នន័យសៀវភៅគំរូ
const books = [
    {
        title: "គំនិតឆ្លាតវៃក្នុងការរកស៊ី",
        author: "ស៊ន សារឿន",
        desc: "សៀវភៅណែនាំអំពីយុទ្ធសាស្ត្រអាជីវកម្ម និងការគ្រប់គ្រងហិរញ្ញវត្ថុសម្រាប់សហគ្រិនជំនាន់ថ្មី។",
        emoji: "💼"
    },
    {
        title: "ទម្លាប់បុគ្គលជោគជ័យ",
        author: "ចាន់ វិបុល",
        desc: "ស្វែងយល់ពីទម្លាប់ប្រចាំថ្ងៃទាំង ៧ យ៉ាងដែលអាចកែប្រែជីវិត និងការងាររបស់អ្នកឱ្យរីកចម្រើន។",
        emoji: "🌅"
    },
    {
        title: "ចិត្តវិទ្យានៃការទំនាក់ទំនង",
        author: "លី ម៉េងហួរ",
        desc: "គន្លឹះក្នុងការនិយាយ និងបង្កើតទំនាក់ទំនងល្អជាមួយមនុស្សជុំវិញខ្លួន ទាំងក្នុងសង្គម និងកន្លែងធ្វើការ។",
        emoji: "🗣️"
    },
    {
        title: "កម្លាំងចិត្តអនាគតភ្លឺស្វាង",
        author: "សុខ ភាវី",
        desc: "បណ្តុំរឿងរ៉ាវលើកទឹកចិត្ត និងទស្សនៈវិជ្ជមានសម្រាប់ជំនះរាល់ឧបសគ្គក្នុងឆាកជីវិត។",
        emoji: "✨"
    }
];

const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('searchInput');

// មុខងារបង្ហាញសៀវភៅនៅលើ Screen
function displayBooks(booksArray) {
    bookGrid.innerHTML = ""; // លុបទិន្នន័យចាស់ចេញសិន
    
    if(booksArray.length === 0) {
        bookGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #7f8c8d; padding: 20px;">រកមិនឃើញសៀវភៅដែលអ្នកស្វែងរកទេ!</p>`;
        return;
    }

    booksArray.forEach(book => {
        const card = document.createElement('div');
        card.classList.add('book-card');
        
        card.innerHTML = `
            <div class="book-cover">${book.emoji}</div>
            <div class="book-info">
                <div>
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">អ្នកនិពន្ធ: ${book.author}</p>
                    <p class="book-desc">${book.desc}</p>
                </div>
                <button class="btn-read" onclick="alert('អរគុណសម្រាប់ការចាប់អារម្មណ៍អានសៀវភៅ៖ ${book.title}')">អានឥឡូវនេះ</button>
            </div>
        `;
        bookGrid.appendChild(card);
    });
}

// មុខងារ Search សៀវភៅ
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredBooks = books.filter(book => {
        return book.title.toLowerCase().includes(searchTerm) || 
               book.author.toLowerCase().includes(searchTerm);
    });
    
    displayBooks(filteredBooks);
});

// ដំណើរការបង្ហាញសៀវភៅដំបូងនៅពេលបើក Page
displayBooks(books);