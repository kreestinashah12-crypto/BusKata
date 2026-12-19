# AI_LOG.md

I used Claude (an AI chat assistant) while working on this assignment. The route data was collected by me from friends and my own trips. The AI helped me understand the steps and wrote the first version of the code, and I tested everything myself.

## 5 most important prompts I used
| # | Prompt (short) | What I did with the answer |
|---|---|---|
| 1 | I uploaded the assignment PDF and asked it to explain every step from A to Z. | I followed the plan in order: topic, data, HTML and CSS, JavaScript, GitHub Pages, documents. |
| 2 | I asked for topic ideas and said bus routes would be better because many people do not know which bus goes where. | I chose bus, micro and tempo routes and fares in Kathmandu for SDG 11. |
| 3 | I asked what questions to ask on the stands and how to write my notes before making the Excel sheet. | I used the same short question list for every route, then turned my notes into data.json with 16 records. |
| 4 | I asked for index.html, style.css and script.js with cards, search, filter, sort, summary and a report form. | I pasted the files into VS Code, ran them with Live Server, and read each function to understand it. |
| 5 | I asked it to change the search into From and To boxes, add a map link, and make all the text English. | I replaced the files and tested the search in the browser, for example Airport and Gaushala. |

## A place where the AI was wrong or unhelpful
- The AI wrote one of my routes as "Tinkune to Budhanilkantha" when my notes said Tinkune to Boudha. I found it by comparing with my own notes and corrected it.
- It also described the Kalanki route as going to Lagankhel and Tinkune in a way that did not match what my friend told me. I corrected it and kept the stops from my friend's answer.
- When I copied a long script.js, part of the code was cut off. VS Code showed a red error and the Problems tab showed 1. I found the half line at the end and replaced the whole file.

## One feature I wrote or rewrote myself
I added a new validation rule in `validateForm` in script.js. A route name that is only numbers (for example 123) is rejected with the message "Route name cannot be only numbers." I tested it by typing 123 in the report form and the error showed next to the field.