import { createContext } from "react";
import { useState } from "react";

export const SongContext = createContext()

export const SongContextProvider = ({ children }) => {

    const [ song, setSong ] = useState({

url:
"https://ik.imagekit.io/wri0aeahp/cohort-2/moodify/songs/Jatt_Mehkma__R…",
posterUrl:
"https://ik.imagekit.io/wri0aeahp/cohort-2/moodify/posters/Jatt_Mehkma_…",
title:
"Jatt Mehkma (RiskyjaTT.CoM)",
mood:
"happy"})

    const [ loading, setLoading ] = useState(false)

    return (
        <SongContext.Provider
            value={{ loading, setLoading, song, setSong }}
        >
            {children}
        </SongContext.Provider>
    )

}