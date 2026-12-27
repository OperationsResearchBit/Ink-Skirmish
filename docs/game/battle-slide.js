/* System: Presentation. battle drawing, part 2 of 7. */
/* A pushed piece: eases off, brakes, knocks back a touch and settles. */
const slide=p=>p<.8?(q=>q*q*(3-2*q))(p/.8):p<1?1-.035*Math.sin((p-.8)/.2*Math.PI):1;
