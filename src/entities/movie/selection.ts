import type { CatalogFilters } from './filters'
import type { Movie } from './types'

export const selection: Movie[] = [
    {
        id: 45745,
        title: 'Sintel',
        releaseDate: '2010-09-27',
        genreIds: [14, 12, 16],
        poster: '/films/sintel.webp',
        backdrop: '/films/sintel-backdrop.webp',
        overview:
            'On the rooftops of a desert city, a young traveler nurses an injured dragon back to health. When he disappears, she follows his trail far beyond the city walls.',
        runtime: 15,
        director: 'Colin Levy',
        cast: [
            { name: 'Halina Reijn', character: 'Sintel' },
            { name: 'Thom Hoffman', character: 'Shaman' }
        ]
    },
    {
        id: 593048,
        title: 'Spring',
        releaseDate: '2019-04-04',
        genreIds: [14, 12, 16],
        poster: '/films/spring.webp',
        backdrop: '/films/spring-backdrop.webp',
        overview:
            'A shepherd girl and her dog climb into a mist-covered valley. Waking the enormous spirits that sleep there is the only way to bring spring back to the mountains.',
        runtime: 8,
        director: 'Andy Goralczyk'
    },
    {
        id: 1062079,
        title: 'Charge',
        releaseDate: '2022-12-15',
        genreIds: [878, 28, 16],
        poster: '/films/charge.webp',
        backdrop: '/films/charge-backdrop.webp',
        overview:
            'In a city running out of power, an old man slips into a battery factory. The machinery is still running, and its security droid has orders of its own.',
        runtime: 4,
        director: 'Hjalti Hjálmarsson'
    },
    {
        id: 1687677,
        title: 'Singularity',
        releaseDate: '2026-05-11',
        genreIds: [878, 14, 16],
        poster: '/films/singularity.webp',
        overview:
            'At the edge of a young universe, a tiny creature loses its home in the ice. A flock of luminous strangers offers a chance to begin again.',
        runtime: 7,
        director: 'Andy Goralczyk'
    },
    {
        id: 133701,
        title: 'Tears of Steel',
        releaseDate: '2012-09-26',
        genreIds: [878, 16],
        poster: '/films/tears-of-steel.webp',
        overview:
            'Years after a breakup on an Amsterdam bridge, a group of survivors rebuilds that moment inside a laboratory. Getting the memory right may keep their city standing.',
        runtime: 12,
        director: 'Ian Hubert',
        cast: [
            { name: 'Derek de Lint', character: 'Old Thom' },
            { name: 'Sergio Hasselbaink', character: 'Barley' },
            { name: 'Rogier Schippers', character: 'Captain' },
            { name: 'Vanja Rukavina', character: 'Thom' },
            { name: 'Denise Rebergen', character: 'Celia' }
        ]
    },
    {
        id: 891761,
        title: 'Sprite Fright',
        releaseDate: '2021-10-29',
        genreIds: [35, 27, 14, 16],
        poster: '/films/sprite-fright.webp',
        overview:
            'A camping trip introduces five teenagers to the tiny mushroom dwellers of a British forest. Their hosts have some firm ideas about how visitors should behave.',
        runtime: 10,
        director: 'Matthew Luhn and Hjalti Hjálmarsson',
        cast: [
            { name: 'Valerie LaPointe', character: 'Ellie' },
            { name: 'Gabriel Bisset-Smith', character: 'Rex' },
            { name: 'Nicole Davis', character: 'Victoria' },
            { name: 'Homer Todiwala', character: 'Jay' },
            { name: 'Ed Kear', character: 'Phil' }
        ]
    },
    {
        id: 717986,
        title: 'Coffee Run',
        releaseDate: '2020-05-29',
        genreIds: [16],
        poster: '/films/coffee-run.webp',
        overview:
            'A woman sets off at a run, and the city begins to rearrange itself around her. Each step brings another memory of a relationship into view.',
        runtime: 3,
        director: 'Hjalti Hjálmarsson'
    },
    {
        id: 9761,
        title: 'Elephants Dream',
        releaseDate: '2006-03-24',
        genreIds: [878, 16],
        poster: '/films/elephants-dream.webp',
        overview:
            'Proog leads Emo through the moving parts of a vast machine. The farther they travel, the less his young companion believes in the world his guide describes.',
        runtime: 11,
        director: 'Bassam Kurdali',
        cast: [
            { name: 'Tygo Gernandt', character: 'Proog' },
            { name: 'Cas Jansen', character: 'Emo' }
        ]
    },
    {
        id: 10378,
        title: 'Big Buck Bunny',
        releaseDate: '2008-04-10',
        genreIds: [35, 10751, 16],
        poster: '/films/big-buck-bunny.webp',
        overview:
            'A giant rabbit wants to spend a quiet morning watching butterflies. Three woodland bullies interrupt him, and the meadow becomes the setting for an elaborate prank.',
        runtime: 10,
        director: 'Sacha Goedegebure'
    },
    {
        id: 358332,
        title: 'Cosmos Laundromat: First Cycle',
        releaseDate: '2015-08-10',
        genreIds: [14, 16],
        poster: '/films/cosmos-laundromat.webp',
        overview:
            'On a windswept island, a sheep named Franck meets a salesman with an unusual proposition. One turn of a timer could let Franck experience a different life.',
        runtime: 12,
        director: 'Mathieu Auvray',
        cast: [
            { name: 'Pierre Bokma', character: 'Franck' },
            { name: 'Reinout Scholten van Aschat', character: 'Victor' }
        ]
    },
    {
        id: 1177628,
        title: 'Wing It!',
        releaseDate: '2023-09-12',
        genreIds: [35, 16],
        poster: '/films/wing-it.webp',
        overview:
            'An engineer is preparing a space shuttle when an aspiring pilot barges in. After an accidental launch, the pair has to learn to fly together.',
        runtime: 4,
        director: 'Rik Schutte'
    }
].map((movie) => ({ rating: null, backdrop: null, cast: [], ...movie }))

export function filterSelection({ q, genre, year, sort, page }: CatalogFilters) {
    const query = q.toLowerCase()
    const matches = selection.filter((movie) => {
        if (query && !movie.title.toLowerCase().includes(query)) return false
        if (genre && !movie.genreIds.includes(genre)) return false
        return !year || movie.releaseDate.startsWith(String(year))
    })

    if (sort === 'newest') matches.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    if (sort === 'rating') matches.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1))

    const pageSize = 20
    const start = (page - 1) * pageSize
    return { movies: matches.slice(start, start + pageSize), pages: Math.ceil(matches.length / pageSize) }
}
