import movies from "./movies.js"

let wrapper = document.querySelector('.wrapper')
let input = document.querySelector('input')
let btnAll = document.querySelectorAll('button')[0]
let btnSort = document.querySelectorAll('button')[1]
let btnSearch = document.querySelectorAll('button')[2]

function showmovies(list) {
    wrapper.innerHTML = ""
    list.forEach(v => {
        let card = document.createElement('div')
        card.style.background = '#333333'
        card.style.width = '244px'
        card.style.height = '368px'
        card.style.borderRadius = '10px'

        card.innerHTML = `
          <div class="flex justify-center items-center flex-col pt-[20px] gap-[10px] text-white">
            <img src="/deadpool.png" alt="">
            <p class="font-bold">${v.Title}</p>
            <div class="flex gap-[20px]">
              <p>${v.imdb_rating}</p>
              <p>${v.movie_year}</p>
            </div>
            <p>${v.Categories}</p>
            <button class="w-[75px] h-[35px] bg-green-500 text-white rounded-[5px] mt-[20px]">
              more info
            </button>
          </div>
        `

        wrapper.appendChild(card)
    })
}

showmovies(movies)

btnSearch.addEventListener('click', (e) => {
    e.preventDefault()
    let value = input.value.toLowerCase().trim()
    let filtered = movies.filter(p =>
        String(p.Title).toLowerCase().includes(value)
    )
    showmovies(filtered)
})

btnAll.addEventListener('click', () => {
    showmovies(movies)
})

btnSort.addEventListener('click', () => {
    let sorted = [...movies].sort(
        (a, b) => parseFloat(a.imdb_rating) - parseFloat(b.imdb_rating)
    )
    showmovies(sorted)
})
