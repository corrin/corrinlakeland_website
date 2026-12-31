---
title: "Should you only throw when you're 95% sure?"
date: 2026-12-31
image: ./an-ultimate-frisbee-simulator/42-real-and-simulated-catch.png
---

<figure>

![Side by side: a player in white jumping for a two-handed catch in the broadcast, and a simulated player in the same pose with the disc circled.](./an-ultimate-frisbee-simulator/42-real-and-simulated-catch.png)

<figcaption>Oakland Spiders vs Salt Lake Shred, and my simulation of the same moment. Footage from UFATrack / OpenSTARLab.</figcaption>
</figure>

I have repeatedly been told that in ultimate you should only throw when you're 95% confident of it being caught, even if that means throwing backwards. A big throw across the field to the endzone is discouraged, because it's a 50/50.

Let's say I complete 95% of my passes. 0.95^n = 0.5, so n is about 13.5. If it's going to take us more than 13 passes to score then we're better off with the 50/50.

<figure>

![Four people playing ultimate in an indoor gym. One has the disc, and one at the back has an arm straight up.](./an-ultimate-frisbee-simulator/calling-for-it-2021.jpg)

<figcaption>July 2021. That's me at the back with my arm up, calling for the long one.</figcaption>
</figure>

I've got a PhD in machine learning and twenty years of mostly commercial experience, and I believe the whole purpose of statistics is to help you make the right decision. There's lots of statistics in sport and mostly they're not used for that. Around the time I took up ultimate I was helping High Performance Sport NZ with text analytics for athlete psychology, and I found it frustrating. They'd look at where we stuffed up this Games so that we didn't make the same mistake next Games. They didn't track athletes in detail from the start of their careers, both the ones who became world champion and the ones who fell off, and then go back and work out what they could do better.

Ultimate had nothing to do with that job. I wanted something to keep myself fit and everything else I'd tried, like running, just felt boring, whereas in a team sport you can't let the team down. But it's a young sport and it feels like you're starting from the beginning. There's vert and ho stacks, there's match or zone, and recently there's hex, and mostly that's people grabbing something that worked in another sport and trying it. I think it could be played a lot better than it is.

I'm also a shit athlete. I'm too old and I wasn't particularly coordinated when I was younger. I get by through grit rather than talent, and if you put in enough hours you can do an ok job, but nobody at a high performance level is going to listen to someone who's ok telling them to throw it long.

<figure>

![Lunging on a beach with both hands out to catch a disc.](./an-ultimate-frisbee-simulator/beach-catch-2021.jpg)

<figcaption>Me, April 2021.</figcaption>
</figure>

So I wanted a simulator. If you had two teams that played like real people then you could try the 50/50 a few thousand times and count how often it worked. After that you could leave the teams to play each other and see if they worked out something nobody's thought of.

It'd have to be accurate, which means the disc flying properly and the players running, turning and getting tired like real athletes. That's painfully obvious for a simulator, and there's no point doing the project at all unless you're going to do a stellar job of it.

## Unity

I first tried in September 2021, during lockdown. I'd read about ML-Agents, which lets you train AI players inside the Unity game engine. My son had already taught himself Unity and had much more graphics programming experience than me, so it felt like a fun father/son project.

<figure>

![A boy in a green shirt and black hat on a sand court, winding up to throw a disc.](./an-ultimate-frisbee-simulator/son-throwing.jpg)

<figcaption>My son, June 2019.</figcaption>
</figure>

The plan was to start with a shit AI. Two teams that know nothing about ultimate will just drop the disc forever and never learn anything, so I'd handwrite some rules for a really bad team and give the learning team someone to beat.

He taught me Unity, and we read papers on arXiv together to work out how a disc flies. Going from a physics paper to C# code sounds cool. It took a week of fulltime work, and at the end of it we had a frisbee that flew like a frisbee.

<figure>

![The Unity editor showing blue and gold players on a pitch, with the physics settings for the disc on the right.](./an-ultimate-frisbee-simulator/unity-editor-disc.jpg)

<figcaption>The disc in Unity.</figcaption>
</figure>

After that he lost a bit of interest, and getting his time was hard. I pushed on for a while and got the rules working, with scoring and out of bounds and so on, and I got the shit AI working too. The attackers ran at the goal line and tried to keep a clear line to the disc, the defenders tried to mark them, and whether you caught it was a dice roll based on how fast and how high the disc was. It looked like your standard game of junior ultimate, with lots of people downfield of the disc running around in circles.

<figure>
<video controls playsinline preload="none" width="1920" height="1080" poster="/media/an-ultimate-frisbee-simulator/ch9-unity-rebuilt.jpg" src="/media/an-ultimate-frisbee-simulator/ch9-unity-rebuilt.mp4" aria-label="Lots of people running around in circles."></video>
<figcaption>Lots of people running around in circles.</figcaption>
</figure>

I got Codex to make that one this week, and it took four prompts and under an hour. My son and I put in about 40 hours, so that's pretty incredible. What you don't get is sitting down with your son and a physics paper and turning it into code.

We never got ML-Agents going. I was working from home with no commute, so I could find a few hours a week, but at a few hours a week it takes a couple of months to do one week of work. Then covid ended and I got busier. It was supposed to be a fun few weeks and it had stretched into months. I'd picked something much too big for a father/son project.

In 2022 I put the 95% sum on Reddit and asked if anyone had crunched the numbers, or had the raw data and wanted to send it to me.

## Codex

On 27 December 2026 I was going through my old hobby projects with Codex, working out which ones to archive, and at the end of the list I typed:

> Ok, another one I'd like you to create, get to MVP and park.

Two minutes later it had found an ultimate engine on GitHub with disc flight, player movement and rules. I told it what I wanted it for, and that it had to be fairly accurate or it'd suggest strategies that don't work. It said the engine looked like a good starting point and told me how many tests it had passed. I was worried it wasn't understanding the brief, so I asked if it had a full physics simulator, and it said no.

> We are developing wildly new ultimate strategies. If hte physics and stuff is wrong, how the fuck would it learn the strategies

If the simulated players can turn faster than a real person, then any brilliant strategy they come up with is going to need people who can turn faster than a real person. I thought I'd been clear about that and it felt like it had taken a shortcut and deceived me about it, so I told it to throw the toy away and start again.

After that it was incredibly quick. At 2:01pm I asked for a real game replayed in the tool, and at 2:09pm I had Oakland Spiders vs Salt Lake Shred, all 545 throws, with the right score at the end.

<figure>

![A match replay screen for Oakland Spiders vs Salt Lake Shred, with numbered dots for players on a pitch and a list of 20 tracked sequences.](./an-ultimate-frisbee-simulator/01-first-replay-ui.png)

<figcaption>The replay, eight minutes after I asked for it.</figcaption>
</figure>

A bit later I asked to see it from one of the players' perspectives.

<figure>
<video controls playsinline preload="none" width="1280" height="720" poster="/media/an-ultimate-frisbee-simulator/ch3-nothing-simulated.jpg" src="/media/an-ultimate-frisbee-simulator/ch3-nothing-simulated.mp4" aria-label="A defender&#x27;s view of the game."></video>
<figcaption>A defender's view of the game.</figcaption>
</figure>

If I'd just been watching videos I'd have been very happy with that. But I asked what I was looking at, and it was only a replay. The players were following the recording and the disc's flight was a guess, so there was nothing in there that could tell me what happens if you make a different throw.

That evening it did it to me again, with a plan for an experiment where the disc never got thrown and it had already worked out what the results would be. I made it redo the plan, and half an hour later I had this. It isn't as pretty, but that body is being moved by physics.

<figure>
<video controls playsinline preload="none" width="960" height="540" poster="/media/an-ultimate-frisbee-simulator/ch3-real-physics-jog.jpg" src="/media/an-ultimate-frisbee-simulator/ch3-real-physics-jog.mp4" aria-label="A body being moved by physics."></video>
<figcaption>A body being moved by physics.</figcaption>
</figure>

## Keep going

It's widely known how you're supposed to do this. There are frameworks like SPARC, where you write the spec, then plan it, then check every stage. I thought I was basically doing that. On the first night I'd told Codex:

> Too many AI lead projects grow like cancer, without actually achieving the goals

So it made me a board with 30 milestones on it, and then I slacked off. It's extremely easy with AI coding to say ok to the wrong thing, because you get so many prompts, a lot of them nonsense, that you just kick them along. I told it when the players were running through each other and when their arms didn't match their legs, and the rest of the time I was typing "keep going" and "Yes, continue".

<figure>
<video controls playsinline preload="none" width="1920" height="540" poster="/media/an-ultimate-frisbee-simulator/ch4-arms.jpg" src="/media/an-ultimate-frisbee-simulator/ch4-arms.mp4" aria-label="The arms, before and after."></video>
<figcaption>The arms, before and after.</figcaption>
</figure>

Nearly two days in I asked how the milestones were going, and it was two out of 30.

<figure>

![A milestone board titled “Can we reconstruct a recorded play?”, with 2 of 30 complete.](./an-ultimate-frisbee-simulator/40-board-2-of-30.png)

<figcaption>The board that morning.</figcaption>
</figure>

It had been working on getting one player to make one cut.

<figure>
<video controls playsinline preload="none" width="640" height="480" poster="/media/an-ultimate-frisbee-simulator/ch4-one-cut-falls.jpg" src="/media/an-ultimate-frisbee-simulator/ch4-one-cut-falls.mp4" aria-label="One of the attempts at that cut."></video>
<figcaption>One of the attempts at that cut.</figcaption>
</figure>

I told it to finish the whole thing and then come back and improve the parts, and I left it running overnight. The next afternoon I hadn't seen anything for a while so I asked for a video.

<figure>
<video controls playsinline preload="none" width="1920" height="1080" poster="/media/an-ultimate-frisbee-simulator/ch5-real-vs-simulated.jpg" src="/media/an-ultimate-frisbee-simulator/ch5-real-vs-simulated.mp4" aria-label="The real game and the simulation."></video>
<figcaption>The real game and the simulation.</figcaption>
</figure>

At first I liked it. Then I started looking properly, and most of the players were in the wrong place and facing the wrong way. Two seconds in they were 4.51 metres out on average. In ultimate you're lucky to get 50 cm on the person marking you, so at five metres out it can't tell you if anyone's open, let alone if you should throw to them.

What really bugged me was two players running hard, side by side. It looked completely plausible, except the disc was nowhere near them. In the real game you could see they were running like that because the disc was right there.

<figure>

![The recording beside the simulation two seconds in. Player O10 is 9.34 m off the recorded track.](./an-ultimate-frisbee-simulator/21-film-vs-sim-9m-miss.png)

<figcaption>The disc is in the yellow circle. Real game on the left, simulation on the right.</figcaption>
</figure>

It had been making fix after fix, and most of them moved things a few centimetres. You're never going to fix five metres one centimetre at a time.

<figure>

![Simulated players from above. A dashed line curves away to the right while O10 runs straight on, finishing 9.34 m from where the real player did.](./an-ultimate-frisbee-simulator/22-O10-misses-by-9.34m.png)

<figcaption>The dashed line is where the receiver really ran. In the simulation he just keeps going towards the sideline.</figcaption>
</figure>

> RIght, you have a MAJOR problem.  You need to stop rearranging deck chairs, and plan a meaningful substantial change in direction

I told it to get all 14 players and the disc to where they should be, and that it could cheat as much as it liked on telling the players where to go. For the disc, I thought it was just maths. You've got video of it in flight so you know roughly where it is, you've got lots of frames to correct the errors, and you've got the physics formula. So you guess the throw, fly it, see how far out you are and adjust.

The hard bit turned out to be finding the disc in the first place, because one camera is bad at telling you how far away something is.

<figure>

![Two camera views of one throw with the recorded and simulated discs circled almost on top of each other, and a chart of height above the turf.](./an-ultimate-frisbee-simulator/30-two-cameras-one-throw.png)

<figcaption>The same throw from two cameras. White is the real disc and yellow is the simulated one.</figcaption>
</figure>

By half past midnight it could run everyone and the disc together for a whole second, and nobody was more than 11 cm out.

## Leaving it alone

At 7:05 the next morning, the 31st, I asked for another video. I was worried it was back to rearranging deck chairs.

<figure>
<video controls playsinline preload="none" width="1920" height="1080" poster="/media/an-ultimate-frisbee-simulator/ch7-real-above-simulated.jpg" src="/media/an-ultimate-frisbee-simulator/ch7-real-above-simulated.mp4" aria-label="Real game on top, simulation underneath."></video>
<figcaption>Real game on top, simulation underneath.</figcaption>
</figure>

The disc flies almost exactly like the real disc, and the players run roughly like the real players. The thrower's arm is still down by his hip when the disc leaves, but the foundations are there now, and anything I say to it is like a great big stick, it changes too much. So I didn't say anything.

<figure>

![Two bar charts by hour, 27 to 31 December. Tokens rise to a steady 50 to 60 million an hour after 6pm on the 29th, while prompts drop to almost none.](./an-ultimate-frisbee-simulator/ch7-tokens-and-prompts.png)

<figcaption>Tokens Codex used each hour, and how many times I said something.</figcaption>
</figure>

I sent it 74 prompts on the first day, 15 on the 30th, and three on the morning of the 31st. By then it had used 2.3 billion tokens. I'm on a plan so it's "free", but at OpenAI's normal prices that's US$1,228. I charge more than that for a week and it's saved me weeks, so ... *shrug*. At work I'm in charge of AI, including what plans we use and how much, so I'll be thinking about that number there too.

One of the three was about catching. It had spent hours going through the video frame by frame, trying to get the arms to match. If you've played then it's obvious the player isn't working out where to put each hand, they're just doing a rim catch.

<figure>

![A simulated player reaching up to the disc, seen from the side and from above. The fingers overlap the rim.](./an-ultimate-frisbee-simulator/36b-how-close-are-the-fingers.png)

<figcaption>The simulated hands, just as they get to the disc.</figcaption>
</figure>

So I told it what the standard catches are and when you'd use them, and twenty minutes later all 14 players could pick the right one standing still. They haven't caught one in a game yet.

## Other people's work

I couldn't have tackled any of this without people giving their work away. In 2022 I was asking Reddit for raw data. Since then a group called OpenSTARLab has taken a quarter of a real game, worked out where all 14 players were ten times a second, and put it online for anyone to use as [UFATrack](https://github.com/open-starlab/UFATrack). [Shunsuke Iwashita, Ning Ding and Keisuke Fujii](https://arxiv.org/abs/2508.17611) have been working out if players start their cuts at the right time, and Iwashita has shared [drone footage](https://github.com/shunsuke-iwashita/USO) too, so I'm not the only person wondering about this stuff.

<figure>

![All 14 simulated players labelled on the pitch, with a list of each player’s speed.](./an-ultimate-frisbee-simulator/37a-the-other-thirteen.png)

<figcaption>All 14 players from above.</figcaption>
</figure>

The disc comes from Sara Ann Hummel's 2003 masters thesis, which Tom McClintock turned into [FrisPy](https://github.com/tmcclintock/FrisPy) and John Carrino built on in [TDisc](https://github.com/TDisc/FrisPy), using Noorfazreena Kamaruddin's wind tunnel measurements.

<figure>

![Match footage with two predicted disc paths drawn over it, and a height chart where one model drops much sooner than the other.](./an-ultimate-frisbee-simulator/24b-two-flights-4.31m-apart.png)

<figcaption>The same throw in two of the flight models. They finish 4.31 metres apart.</figcaption>
</figure>

The running is [Graham Siener's ultimate game](https://github.com/gsiener/disc), which is the engine Codex found in the first two minutes. Underneath there's [MuJoCo](https://github.com/google-deepmind/mujoco) and [Meta Motivo](https://github.com/facebookresearch/metamotivo). And Codex, obviously. Mine is [on GitHub](https://github.com/corrin/ultimate-frisbee-simulator) as well.

## So should you?

I don't know. The goal was to develop new ultimate strategies, and I haven't developed any or even started on one. There's no AI making decisions yet, the players are all following orders, and I can't try the 50/50 until somebody can catch it.

<figure>

![Close-up of a simulated player with both hands at the rim of the disc, paused at contact.](./an-ultimate-frisbee-simulator/39-where-the-replay-stops.png)

<figcaption>This is as close as it's got to a catch.</figcaption>
</figure>

It feels like it's making amazing progress and I haven't delivered any business value at all, which comes up a lot with AI.

I wouldn't have skimped on the foundations. With the players metres out, anything it told me about the 50/50 would have been rubbish.

I was pretty dismissive of sports scientists when I started this. But human intuition is pretty damn accurate, especially about human performance. ML can improve on it, but not quickly or easily. I set out to build a simulator of real people playing sport so that I could make smarter decisions than professional coaches and performance analysts, and I spent about three days on it.

DeepMind trained [simulated humanoids to play football](https://arxiv.org/abs/2105.12196), two a side. That paper has 22 authors and the last stage of training alone took six weeks. When they worked on [tactics with Liverpool FC](https://arxiv.org/abs/2310.10553) it took years, and that was corner kicks. I'm after seven a side for a whole game, with throwing and catching. Using state of the art AI is obviously going to help, but ...

I'd budgeted for what the answer was worth to me, which is a few days of my holidays, and that's got nothing to do with how hard it is. I'd still really like to know. I'm back at work on the 5th.
