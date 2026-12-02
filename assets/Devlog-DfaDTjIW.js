import{r as a,g as i,j as n}from"./index-cFs91_JG.js";import{B as l,p as h,c as r}from"./posts-BBiURUXP.js";const d=`---
title: "Finally finished this bullshit"
date: 2026-12-02
pinned: false
---

# I finished my college thesis.
---
To be able to graduate college, you're tasked with making a thesis. Because I'm studying (generalized) Game Development, I had to make a functional 3D puzzle game with **three** other people in Unity.

College gave us ~six weeks to complete the case study, and I'd say it went pretty well. The presentation on the other hand, was hell.

We came in thinking we were prepared, but oh boy did it suck. We had little to none documentation about ANYTHING the game had to show, and out use of Trello was ***abyssmal***. It was so bad that our examinators decided to give us another week to gain sufficient documentation, but it genuinely was so little that by the second presentation we STILL came up short.

In the end, the examinators (which were two of my professors) decided to give us a few more days to gain some feedback, and that they would somewhat turn a blind eye towards the amount of documentation we had. This is where we are at right now.

## I finally submitted everything
And hopefully I'll get a sufficient grade, I guess we'll see in the next log 😭🙏🙏

To check out the GitHub page, check out [this link](https://github.com/TREYX77/QuantumVault) or my [projects page](https://ikbenvlad.github.io/Portfolio/projects).

To check out the (genuinely shitty) game, I left the development build zip [here](https://mega.nz/fm/TJkQkATI). Enjoy it if you can LMFAO.
`,s=Object.entries(Object.assign({"../posts/2026-12-02-finally-finished-this-bullshit.md":d})).map(([e,t])=>{const o=h(t);return o&&{...o,slug:e.slice(e.lastIndexOf("/")+1,-3)}}).filter(Boolean).sort(r);function g(){return a.useEffect(()=>{document.querySelectorAll(".blog-post").forEach((t,o)=>{i.from(t,{scrollTrigger:{trigger:t,start:"top 90%"},opacity:0,y:50,delay:o*.2,duration:1})})},[]),n.jsxs("section",{className:"container",children:[n.jsx("h2",{className:"section-title",children:"Devlog"}),s.length===0&&n.jsx("p",{children:"No posts yet. Check back soon."}),s.map(e=>n.jsx(l,{title:e.title,date:e.date,pinned:e.pinned,body:e.body},e.slug))]})}export{g as default};
