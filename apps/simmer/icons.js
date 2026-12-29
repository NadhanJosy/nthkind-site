const icons={
 gear:'M10 2h4l.6 2.4 1.9.9 2.2-1.1 2.7 3.3-1.6 2 .4 2 2 1.4-1 4.1-2.5.1-1.4 1.5-.1 2.4-4 1-1.5-2h-2l-1.9 1.4-3.4-2.7 1-2.3-.9-1.9L2 14v-4l2.5-.6.9-1.9-1-2.2 3.2-2.6 1.8 1.4ZM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
 plus:'M5 12h14M12 5v14', minus:'M5 12h14', close:'M6 6l12 12M18 6 6 18',
 book:'M12 6q-6-3-10-1v14q5-2 10 1 5-3 10-1V5q-4-2-10 1v14',
 edit:'M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14.5 5.5l4 4',
 clock:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2',
 play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 chart:'M3 5h18M8 12h13M13 19h8',
 flag:'M5 22V3C11 0 14 7 21 3V14C14 18 11 11 5 14',
 next:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',
 check:'M4 12l5 5L20 6',
 oven:'M4 3h16v18H4zM4 9h16M9 12h6M8 6h.1M12 6h.1',
 more:'M5 12h.1M12 12h.1M19 12h.1',
 down:'M6 9l6 6 6-6',
 up:'M12 20V5M6 11l6-6 6 6',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
 bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0M12 3V2',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6M16 15l6-6',
}
export const icon=(k,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k=='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k=='more'?3:1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
export const logo=`<svg aria-hidden="true" width="49" height="47" viewBox="0 0 50 48" fill="currentColor"><path d="M6 23h38l-2 14q-1 5-7 5H15q-6 0-7-5Z M5 20q1-4 13-6t26 1l1 2Z"/><path d="M10 28H3l-1-2m38 2h7l1-2M20 14q-2-6 5-4l1 3M13 11q3-2-1-7M32 9q4-3 1-7M39 10l4-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M13 28q0 10 5 9" fill="none" stroke="var(--bg)" stroke-width="2" stroke-linecap="round"/></svg>`
