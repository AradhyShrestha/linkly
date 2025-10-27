"use client"
import React, { useState } from 'react'
import Link from 'next/link'

const Page = () => {
    const [url, seturl] = useState("")
    const [shortUrl, setShortUrl] = useState("")
    const [generated, setGenerated] = useState("")

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shortUrl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("api/generate/", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                seturl("")
                setShortUrl("")
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
                console.log(result)
                alert(result.message)
            })
            .catch((error) => console.error(error));
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-100 to-purple-200 px-6">
            <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-purple-200 max-w-2xl w-full flex flex-col items-center gap-8">
                <h1 className="text-4xl md:text-5xl font-extrabold text-purple-700 text-center leading-tight">
                    Generate Your Own <span className="text-purple-500">Short URLs</span>
                </h1>

                <p className="text-gray-600 text-center max-w-md">
                    Simplify your links, brand them beautifully, and share them with ease.
                    Get started by entering your long URL below.
                </p>

                <div className="flex flex-col items-center gap-4 w-full mt-2">
                    <input
                        value={url}
                        type="text"
                        placeholder="Enter your URL"
                        className="w-full border border-purple-300/70 bg-purple-50/50 rounded-xl px-5 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm placeholder:text-gray-400"
                        onChange={e => { seturl(e.target.value) }}
                    />
                    <input
                        value={shortUrl}
                        type="text"
                        placeholder="Your Preferred short URL"
                        className="w-full border border-purple-300/70 bg-purple-50/50 rounded-xl px-5 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm placeholder:text-gray-400"
                        onChange={e => { setShortUrl(e.target.value) }}
                    />
                    <button onClick={generate} className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-purple-700 transition-all shadow-md hover:shadow-lg active:scale-95">
                        Generate
                    </button>
                </div>

                <p className="text-sm text-gray-500 mt-2">
                    ✨ Your links are secure, fast, and 100% free to create.
                </p>
 
                {generated &&
                    <code className='bg-gray-400 text-white p-0.5 flex justify-center items-center'>
                        Your Link: <Link target='_blank' href={generated}>{generated}</Link>
                    </code>
                }
            </div>
        </div>



    )
}

export default Page
