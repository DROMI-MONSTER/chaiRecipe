import React from 'react';
import Chaiimage from '../images/image.png'

const ProfileIdCard = (
    {
        name,
        category,
        origin,
        instruction,
        image,
        ingredientWithMeasure,
        vidLink,
    }
) => {

    return (

        <div className="w-full max-w-[95%] md:max-w-4xl border border-zinc-800 bg-zinc-950 rounded-3xl shadow-2xl shadow-black overflow-hidden relative font-sans mx-auto ">


            <div className="relative z-20 w-full h-full p-6 sm:p-8 flex flex-col justify-between">


                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 grow">


                    <div className="w-2/3 sm:w-1/2 md:w-2/5 max-w-70 shrink-0">
                        <div className="aspect-square w-full bg-zinc-900 rounded-2xl border border-zinc-800 p-2 flex items-center justify-center overflow-hidden shadow-2xl">
                            {image ? (
                                <img
                                    src={image}
                                    alt={name}
                                    className="w-full h-full object-cover rounded-xl grayscale-20"
                                />
                            ) : (
                                <img
                                    src={Chaiimage}
                                    alt={name}
                                    className="w-full h-full object-cover rounded-xl grayscale-20"
                                />
                            )}
                        </div>
                    </div>


                    <div className="grow w-full space-y-4">


                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="grow p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Dish</p>
                                <p className="text-xl font-medium text-zinc-100 truncate">{name}</p>
                            </div>
                            <div className="w-full sm:w-28 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl sm:text-center backdrop-blur-sm">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Origin</p>
                                <p className="text-xl font-medium text-green-500  truncate capitalize tracking-wider">
                                    {origin}
                                </p>
                            </div>
                        </div>


                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm overflow-hidden">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">category</p>
                                <p className="text-base font-medium text-zinc-300 truncate tracking-wider">
                                    {category}
                                </p>
                            </div>
                            <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm overflow-hidden">
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Video Link</p>
                                <p className="text-base font-medium text-blue-400 truncate ">
                                    <a href={ vidLink }> Watch Video</a>
                                </p>
                            </div>
                        </div>


                        <div className="w-full p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
                            <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Ingridients</p>
                            <div className="text-base font-medium text-zinc-300 w-full">
                                {ingredientWithMeasure.map((e,step) =>
                                    <div key={step} className='flex w-full justify-between border-b py-2 border-gray-400'>
                                        <div className='tracking-widest font-roboto'>{e[0]}</div>
                                        <div className='tracking-widest font-roboto text-green-600'>{e[1]}</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>


                <div className="flex  flex-row gap-4 mt-6 md:mt-8 pt-6 border-t border-zinc-800/60 h-fit">
                    <div className="grow p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl">
                        <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] mb-1">Method</p>
                        <div className="text-base font-bold text-zinc-300   ">
                            {instruction.split('.').map((e, step) => {
                                if(e)return (
                                    <div key={step}>{`${step + 1}. ${e}`}</div>
                                )
                            })}
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default ProfileIdCard;