---
title: "Calculating rather than estimating in go"
date: 2026-12-16T13:00:00Z
---

At my best I was a 3 dan at Go. I can look at a board part way through a game and tell you the score to within half a dozen points.

That isn't accurate enough.

If I'm ahead I should keep things simple. If I'm behind I need to make something happen. In a close game, "within half a dozen points" doesn't tell me which one I am.

I've been [playing since 1995](/personal/2024/4/playing-go-again/), so a quick look at the board gets me most of the way there. Which makes it awfully tempting to stop at the quick look. But you don't get stronger by taking shortcuts. If I wanted to get better at counting I had to force myself to count.

## Sheer grit

Go doesn't come naturally to me. Multiple people have started after me and rapidly overtaken me. I only got as strong as I did through sheer grit.

The standard way to get stronger is life and death problems. Here's a group of stones, can you kill it? It's easy to do them badly. You spot a likely move, check the answer and go on to the next one.

Janice Kim, who trained in Korea and became a professional, [says the students there](https://signius.livejournal.com/123471.html) couldn't go on to the next problem until they'd "stake your life on your answer".

I wanted to be that sure about reading ahead and about counting. So I wrote myself two training programs.

## Ladders

A ladder is a chase. I threaten to capture your stones, you extend them to escape, I threaten to capture them again and so on, zigzagging across the board. Whether I catch you can depend on a single stone sitting way over on the other side.

I sometimes say that when I try to read too far ahead the stones all blur together. That's a fairly hopeless description. For them to blur together I'd have to be able to see them in the first place.

If I close my eyes I don't see anything. Apparently there's [a word for this](https://news.exeter.ac.uk/faculty-of-health-and-life-sciences/a-decade-of-aphantasia-research-what-weve-learned-about-people-who-cant-visualise/), aphantasia.

Which is precisely why I picked ladders. I know perfectly well what a ladder looks like. What I need to know is whether this particular ladder is going to hit that particular stone. I can't answer that from experience. I have to follow the chase across the board, one move at a time.

## Counting

I wrote the original counting program in Tcl/Tk when I was a teenager, still learning to play. It took a recorded game, stopped part way through and asked me what the final score would be. If I picked the right winner but got the margin wrong, then as far as I was concerned I'd got the problem wrong.

Thirty years later I resurrected it, with AI doing about 99% of the work. That left me to decide what the right answer was.

The obvious one is the result of the game. But in one of the games in my collection, Black was about ten points ahead after 88 moves and White went on to win. I'd be a bit annoyed if the only way to get full marks was to anticipate Black stuffing it up.

So [KataGo](https://github.com/lightvector/KataGo), which plays considerably better than I do, checks the positions first. I only get asked about a position if its assessment is within a point and a half of how the game finished. In that particular game move 88 was out. Move 157 was in.

The point and a half is the latitude I give the computer in choosing a question. The number I'm aiming for when it tells me how far out I was is zero.

## The path

In 2011 I represented New Zealand at the World Amateur Go Championship. I was very much on the decline by then. I'd stopped playing competitively in 2006, when my son was born. I had a bunch of lessons from a professional just beforehand to clear the rust off.

I came 28th.

While I was there I could feel that I had the potential to get to high dan. I wasn't so far on the decline that I couldn't reverse it. I could see a path. I'd have to dedicate my life to it, 100%, and I was pretty sure I'd make it.

But I knew I'd never get stronger than that. I'd never go pro.

I didn't take it.

I'm now barely holding onto 2 dan, and I'm closer to 1 dan than 3. I can still tell you the score to within half a dozen points.

I still have to sit down and count.
