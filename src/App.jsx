import { useEffect, useState } from 'react'
import Loading from './components/Loading';
import Card from './components/Card';


function App() {
    const [index, setIndex] = useState(0)
    const [data, setData] = useState(null)
    useEffect(() => {
        async function fetchingData() {
            try {
                const fetchedData = await fetch('https://api.freeapi.app/api/v1/public/meals')
                const response = await fetchedData.json();
                setData(response.data.data);
                console.log(response.data.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchingData()
    }, [])

    function previous() {
        setIndex(numb => Math.max(numb - 1, 0))
    }
    function next() {
        setIndex(numb => Math.min(numb + 1, 9))
    }

    if (!data) return (<Loading />)

    const meal = []
    const particularMeal = data[index]
    for (let i = 1; i <= 20; i++) {
        if (particularMeal[`strIngredient${i}`]) {
            meal.push([particularMeal[`strIngredient${i}`], particularMeal[`strMeasure${i}`]])
        }
    }
    console.log(meal)
    const dataInCard = data.map((recipe) => (
        <Card
            name={recipe.strMeal}
            category={recipe.strCategory}
            origin={recipe.strArea}
            instruction={recipe.strInstructions}
            image={recipe.strMealThumb}
            ingredientWithMeasure={meal}
            vidLink={recipe.strYoutube}
        />

    ))

    return (
        <div className='bg-gray-900 text-white w-screen h-full min-h-screen  flex flex-col  justify-center items-center p-10'>
            <div className='font-roboto font-extrabold italic text-purple-400 text-4xl m-10'>Top 10 Recipe's</div>
            {dataInCard[index]}
            <div className='mt-10 flex justify-between px-10 gap-10 w-screen md:px-40  lg:px-80 '>
                <button className="bg-blue-800 px-8 py-3 rounded-full  text-xl border-4 font-bold border-blue-950 tracking-widest hover:bg-blue-950"
                    onClick={previous}
                >
                    Previous Recipe
                </button>
                <button className="bg-blue-800 px-8 py-3 rounded-full  text-xl border-4 font-bold border-blue-950 tracking-widest hover:bg-blue-950"
                    onClick={next}
                >
                    Next Recipe
                </button>
            </div>
        </div>
    )
}

export default App
