const INK = '#663d2e';
const TAU = Math.PI * 2;

function shape(context, outline, fill, stroke, weight = 2) {
  const path = new Path2D(outline);
  if (fill) {
    context.fillStyle = fill;
    context.fill(path);
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = weight;
    context.stroke(path);
  }
}

function ellipse(context, cx, cy, rx, ry, fill, rotation = 0) {
  context.beginPath();
  context.ellipse(cx, cy, rx, ry, rotation, 0, TAU);
  context.fillStyle = fill;
  context.fill();
}

function box(context, x, y, width, height, radius, fill, stroke, weight = 1) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = weight;
    context.stroke();
  }
}

function gradient(context, y, height, start, end) {
  const paint = context.createLinearGradient(0, y, 0, y + height);
  paint.addColorStop(0, start);
  paint.addColorStop(1, end);
  return paint;
}

export function drawHeart(context, x, y, size, color, tilt = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(tilt);
  context.scale(size / 20, size / 20);
  shape(context, 'M0 8C-3 5-10 0-10-4C-10-10-3-10 0-5C3-10 10-10 10-4C10 0 3 5 0 8Z', color);
  context.restore();
}

export function drawSpark(context, x, y, size, color, tilt = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(tilt);
  context.scale(size, size);
  shape(context, 'M0 -1Q.14 -.14 1 0Q.14 .14 0 1Q-.14 .14 -1 0Q-.14 -.14 0 -1Z', color);
  context.restore();
}

function drawPaw(context, x, y, size, color, tilt = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(tilt);
  context.scale(size / 23, size / 23);
  shape(context, 'M0 -1C-3-1-5 2-7 4C-10 7-8 11-4 10Q0 8 4 10C8 11 10 7 7 4C5 2 3-1 0-1Z', color);
  ellipse(context, -8, -3, 2.4, 3.4, color, -.37);
  ellipse(context, -3, -7, 2.4, 3.5, color, -.13);
  ellipse(context, 3, -7, 2.4, 3.5, color, .13);
  ellipse(context, 8, -3, 2.4, 3.4, color, .37);
  context.restore();
}

function drawWindow(context, x, y, scale) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  const arch = 'M0 162V66C0 30 26 5 59 5S118 30 118 66V162Z';
  shape(context, 'M-8 165V66C-8 23 22-4 59-4S126 23 126 66V165Z', '#fbede0', '#ddaf96', 2);
  context.save();
  context.clip(new Path2D(arch));
  shape(context, arch, gradient(context, 5, 157, '#e9eee2', '#f9efc9'));
  ellipse(context, 83, 50, 19, 19, '#fff6cf');
  shape(context, 'M-5 97Q8 82 21 90Q30 76 49 93Q57 92 61 98Z', '#fff8ec');
  shape(context, 'M63 76Q72 64 83 71Q90 64 104 75Z', '#fff9ed');
  shape(context, 'M-5 132Q26 104 57 124T129 111V171H-5Z', '#dfe3c7');
  shape(context, 'M-5 151Q30 118 75 142Q108 127 131 138V172H-5Z', '#cbd5ac');
  shape(context, 'M59 0V168M-2 83H121', null, '#fff7e9', 6);
  shape(context, 'M61 6V159M0 85H118', null, '#ead4bd', 1);
  context.restore();
  shape(context, arch, null, '#e2bca3', 2);
  shape(context, 'M-4 17Q2 73-14 104Q-3 111 6 105Q8 133-3 157Q-18 164-27 154Q-15 125-20 105Q-23 77-17 41Q-14 24-4 17Z', gradient(context, 17, 147, '#f5d3c1', '#eebea8'), '#e3aa91', 1.3);
  shape(context, 'M122 17Q116 73 132 104Q121 111 112 105Q110 133 121 157Q136 164 145 154Q133 125 138 105Q141 77 135 41Q132 24 122 17Z', gradient(context, 17, 147, '#f5d3c1', '#eebea8'), '#e3aa91', 1.3);
  shape(context, 'M-8 31Q-17 75-15 101M-11 109Q-9 133-17 152M126 31Q135 75 133 101M129 109Q127 133 135 152', null, '#e7b39f', 1.3);
  shape(context, 'M-20 104Q-9 110 6 105M112 105Q127 110 138 104', null, '#d19b83', 2);
  box(context, -12, 160, 143, 8, 3, '#eccead', '#dcb393', 1.5);
  box(context, -15, 158, 149, 5, 2, '#f7e4c9');
  context.restore();
}

function drawPlant(context, x, y, scale) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  ellipse(context, 0, -1, 43, 8, '#ac72502a');
  shape(context, 'M0-39Q-6-75-24-101M3-43Q5-82 24-112M-3-47Q-5-65-38-74M5-48Q16-72 38-77M0-44Q7-101-5-125', null, '#839268', 2.3);
  shape(context, 'M-17-92Q-44-92-42-119Q-10-115-17-92Z', '#a3ab7d', '#929e75', 1);
  shape(context, 'M-6-105Q-25-118-8-138Q9-119-6-105Z', '#a6ad7e', '#929e75', 1);
  shape(context, 'M17-99Q16-123 45-124Q46-99 17-99Z', '#b4ba88', '#9ea776', 1);
  shape(context, 'M-16-63Q-46-60-53-82Q-25-90-16-63Z', '#b1b88b', '#9ca57b', 1);
  shape(context, 'M13-66Q25-92 53-78Q41-57 13-66Z', '#a2ac81', '#909e74', 1);
  shape(context, 'M-32-48H32L23-5Q20 1 12 1H-12Q-20 1-23-5Z', gradient(context, -48, 49, '#e4a68d', '#ce8d74'), '#c38d75', 1.6);
  box(context, -35, -49, 70, 9, 3, '#efb69d', '#c78d75', 1.5);
  shape(context, 'M-18-29-13-10M-8-28-5-10M4-28 3-10M16-29 12-10', null, '#f2bda6', 1.7);
  context.restore();
}

function drawCouch(context, x, y, scale) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  ellipse(context, 127, -3, 150, 15, '#ab72532c');
  shape(context, 'M25-21h25L44 0H30ZM207-21h26L228 0h-13Z', '#af795f', '#9d6d55', 1.5);
  box(context, 17, -130, 220, 93, 27, gradient(context, -130, 106, '#ebbdac', '#d79a86'), '#c68f7a', 2);
  shape(context, 'M126-125V-68', null, '#d19b88', 1.3);
  box(context, 10, -63, 235, 44, 12, gradient(context, -66, 47, '#e9b5a0', '#d39883'), '#c68f7a', 2);
  box(context, 23, -78, 105, 27, 10, '#f1c5b2', '#cc9581', 1.4);
  box(context, 128, -78, 104, 27, 10, '#efc1af', '#cc9581', 1.4);
  box(context, 0, -91, 29, 64, 12, gradient(context, -91, 64, '#efbeab', '#d9a18c'), '#c68f7a', 1.6);
  box(context, 226, -91, 29, 64, 12, gradient(context, -91, 64, '#efbeab', '#d9a18c'), '#c68f7a', 1.6);
  shape(context, 'M13-82Q7-77 7-64V-40M240-82Q248-78 248-64V-40M35-35H218', null, '#f6cec0', 1.4);
  context.save();
  context.translate(65, -91);
  context.rotate(-.22);
  shape(context, 'M-21-22Q0-17 21-23Q18-4 24 18Q3 16-22 22Q-18 0-21-22Z', '#aab38d', '#8f9f78', 1.5);
  shape(context, 'M-16-17Q2-13 16-18M-14 16Q1 12 17 13', null, '#d2d7ae', 1);
  drawPaw(context, 0, -1, 16, '#d5dbb5', -.1);
  context.restore();
  shape(context, 'M175-110Q188-115 208-109L206-84Q207-66 215-56L219-20Q203-16 185-20L182-53Q173-61 173-82Z', '#f5d59f', '#dbad80', 1.4);
  shape(context, 'M184-105Q179-66 189-57L193-22M196-107Q189-69 201-56L207-21', null, '#ffe7bc', 2.2);
  shape(context, 'M185-24L186-15M191-23L192-14M198-23L199-14M205-24L206-15M212-24L214-16', null, '#d8ac7c', 1.4);
  context.restore();
}

function drawFrame(context, x, y, scale, other = false) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  shape(context, 'M-14 3 0-9 14 3', null, '#d5af91', 1);
  ellipse(context, 0, -9, 1.7, 1.7, '#be9076');
  box(context, -24, 2, 48, 57, 4, '#eac7a6', '#d6a789', 1.3);
  box(context, -19, 7, 38, 47, 1, '#fff7e9', '#dfb99b', 1);
  if (other) {
    shape(context, 'M0 44Q-1 31 8 18M0 42Q-3 32-10 27', null, '#a1a47e', 1.4);
    shape(context, 'M5 25Q4 16 12 16Q14 23 5 25ZM-3 34Q-13 34-13 24Q-4 25-3 34ZM2 39Q7 29 14 30Q13 39 2 39Z', '#b9bd97');
  } else {
    drawPaw(context, 0, 30, 25, '#dba68d', -.19);
  }
  context.restore();
}

export function drawRoom(context, width, height) {
  context.lineJoin = 'round';
  context.lineCap = 'round';
  const floor = height * .768;
  const roomLight = context.createRadialGradient(width * .5, height * .22, 5, width * .5, height * .52, width * .63);
  roomLight.addColorStop(0, '#fff8eb');
  roomLight.addColorStop(.56, '#fff2e3');
  roomLight.addColorStop(1, '#f8dfcc');
  context.fillStyle = roomLight;
  context.fillRect(0, 0, width, height);
  const flecks = Math.ceil(width * height / 1400);
  for (let index = 0; index < flecks; index++) {
    const x = ((index * 73.413 + 19.25) % 433) / 433 * width;
    const y = ((index * 109.937 + 21.06) % 409) / 409 * floor;
    const size = index % 3 === 0 ? .85 : .5;
    ellipse(context, x, y, size, size, index % 4 ? '#b8825c16' : '#fffdfabb');
  }
  for (const [x, y, size, angle] of [[.044, .43, 28, -.4], [.205, .22, 23, .29], [.304, .52, 34, -.34], [.697, .45, 29, .22], [.924, .18, 27, .32], [.908, .47, 33, -.25], [.198, .66, 25, -.16], [.782, .16, 22, -.25]]) {
    drawPaw(context, width * x, height * y, size * Math.min(1, width / 540), '#dcaa8d39', angle);
  }
  context.fillStyle = gradient(context, floor, height - floor, '#f1cbb0', '#f6d8bf');
  context.fillRect(0, floor, width, height - floor);
  for (let line = -4; line <= 4; line++) {
    shape(context, `M${width / 2 + line * width / 7} ${floor}L${width / 2 + line * width / 4} ${height}`, null, '#ce9d7e35', 1);
  }
  for (const offset of [.23, .61, .94]) {
    const y = floor + (height - floor) * offset;
    shape(context, `M0 ${y}H${width}`, null, '#c895742f', 1);
  }
  context.fillStyle = '#f5d6bb';
  context.fillRect(0, floor - 12, width, 12);
  shape(context, `M0 ${floor - 12}H${width}M0 ${floor}H${width}`, null, '#ddb393', 1);
  shape(context, `M0 ${floor - 8}H${width}`, null, '#fff1dc', 1.6);

  const roomScale = Math.min(1.14, width / 820, height / 463);
  const mobile = width < 650;
  drawWindow(context, mobile ? width * .065 : width * .092, height * (mobile ? .29 : .22), roomScale * (mobile ? 1.23 : 1.03));
  drawFrame(context, width * (mobile ? .82 : .799), height * .33, roomScale * .96);
  drawFrame(context, width * (mobile ? .91 : .858), height * .39, roomScale * .72, true);
  drawPlant(context, width * (mobile ? .13 : .103), floor + 13 * roomScale, roomScale * 1.02);
  drawCouch(context, width * (mobile ? .695 : .732), floor + 13 * roomScale, roomScale * .91);

  const rugX = width * .5;
  const rugY = floor + (height - floor) * .48;
  const rugWidth = width * (mobile ? .35 : .278);
  const rugHeight = Math.min(37, height * .063);
  ellipse(context, rugX, rugY + 4, rugWidth + 3, rugHeight + 2, '#ae735132');
  for (let tassel = -5; tassel <= 5; tassel++) {
    const tasselY = rugY + tassel * rugHeight * .105;
    const edge = rugWidth * Math.sqrt(1 - (tassel * .105) ** 2);
    for (const side of [-1, 1]) {
      const end = rugX + side * edge;
      shape(context, `M${end - side * 3} ${tasselY}q${side * 9} 0 ${side * 13} ${tassel * .45}`, null, '#d69d88', 1.4);
    }
  }
  ellipse(context, rugX, rugY, rugWidth, rugHeight, '#dfa48e');
  ellipse(context, rugX, rugY - 1, rugWidth * .969, rugHeight * .89, '#f4c3ae');
  ellipse(context, rugX, rugY - 1, rugWidth * .89, rugHeight * .72, '#efb7a1');
  ellipse(context, rugX, rugY - 1, rugWidth * .86, rugHeight * .64, '#f4c6b0');
  context.save();
  context.translate(rugX, rugY);
  context.scale(1, .36);
  for (let print = -2; print <= 2; print++) drawPaw(context, print * rugWidth * .28, print % 2 ? -16 : 12, 22, '#e8aa94', print * .14);
  context.restore();
}

function drawEar(context, side, bounce) {
  context.save();
  context.translate(side * 43, -101);
  context.scale(side, 1);
  context.rotate(bounce * side);
  shape(context, 'M-7-5C12-21 27-1 29 18C32 30 35 42 27 48Q22 54 17 51Q11 56 7 50Q0 51-4 42Q-10 28-7-5Z', gradient(context, -13, 66, '#bd784e', '#985536'), INK, 2.5);
  shape(context, 'M9-5Q23 3 23 24Q23 35 27 40M12 13Q13 31 17 38', null, '#d89a70', 1.7);
  context.restore();
}

export const outfits = [
  { id: 'classic', name: 'Classic Bruno', tag: 'Everyday', swatch: '#bc6854' },
  { id: 'santa', name: 'Santa Bruno', tag: 'Christmas', swatch: '#c63d35' },
  { id: 'reindeer', name: 'Reindeer Bruno', tag: 'Christmas', swatch: '#8b5233' },
  { id: 'elf', name: 'Elf Helper', tag: 'Christmas', swatch: '#3d824b' },
  { id: 'sweater', name: 'Holiday Sweater', tag: 'Christmas', swatch: '#2e6f4e' },
  { id: 'winter', name: 'Cozy Winter', tag: 'Winter', swatch: '#b94452' },
  { id: 'hanukkah', name: 'Festival of Lights', tag: 'Hanukkah', swatch: '#34639c' },
  { id: 'diwali', name: 'Festive Kurta', tag: 'Diwali', swatch: '#d9822b' },
  { id: 'newyear', name: 'New Year’s Party', tag: 'New Year', swatch: '#2f3d66' },
];

function drawOutfitBody(context, outfit) {
  if (outfit === 'santa') {
    shape(context, 'M-39-53Q-48-41-46-24Q-24-18 0-20Q24-18 46-24Q48-41 39-53Z', gradient(context, -53, 35, '#d6453a', '#a92c25'), INK, 2);
    shape(context, 'M-46-26Q-23-19 0-21Q23-19 46-26Q47-19 41-17Q20-12 0-14Q-20-12-41-17Q-47-19-46-26Z', '#fff9f0', '#dcc6b3', 1.4);
    shape(context, 'M-5-46H5V-18H-5Z', '#fff9f0');
    shape(context, 'M-44-31Q0-25 44-31L45-25Q0-19-45-25Z', '#4d322b', INK, 1.3);
    box(context, -6, -32, 12, 10, 2.5, '#f2c15a', '#9c6e21', 1.4);
    box(context, -2.5, -29.5, 5, 5, 1, '#4d322b');
  } else if (outfit === 'elf') {
    shape(context, 'M-38-53Q-47-40-44-23Q-22-17 0-19Q22-17 44-23Q47-40 38-53Z', gradient(context, -53, 35, '#4b9658', '#316e3d'), INK, 2);
    shape(context, 'M-45-26L-32-17L-20-25L-10-16L0-24L10-16L20-25L32-17L45-26L42-29Q0-23-42-29Z', '#d6453a', INK, 1.3);
    ellipse(context, 0, -34, 3, 3, '#f3c65f');
    ellipse(context, 0, -25, 3, 3, '#f3c65f');
  } else if (outfit === 'sweater') {
    shape(context, 'M-39-53Q-49-40-46-21Q-23-14 0-16Q23-14 46-21Q49-40 39-53Z', gradient(context, -53, 38, '#347c56', '#23593d'), INK, 2);
    shape(context, 'M-46-25Q0-18 46-25L45-19Q0-12-45-19Z', '#c9433d', INK, 1.3);
    shape(context, 'M-39-38L-28-31L-18-38L-8-31L0-38L8-31L18-38L28-31L39-38', null, '#fff5e4', 2);
    for (const [sx, sy] of [[-24, -44], [0, -29], [24, -44]]) drawSpark(context, sx, sy, 4.2, '#f9e3a8');
  } else if (outfit === 'hanukkah') {
    shape(context, 'M-38-53Q-47-40-45-22Q-22-16 0-18Q22-16 45-22Q47-40 38-53Z', gradient(context, -53, 36, '#3b71b3', '#284f82'), INK, 2);
    shape(context, 'M-44-26Q0-19 44-26L43-21Q0-14-43-21Z', '#f4f7fc', '#b7c7de', 1.2);
    for (const [sx, sy] of [[-18, -33], [18, -33]]) drawSpark(context, sx, sy, 4, '#f3d478');
  } else if (outfit === 'diwali') {
    shape(context, 'M-39-53Q-48-40-46-21Q-22-15 0-17Q22-15 46-21Q48-40 39-53Z', gradient(context, -53, 37, '#e8932e', '#c66622'), INK, 2);
    shape(context, 'M-15-50L-11-17M15-50L11-17', null, '#f9d776', 2);
    shape(context, 'M-45-24Q0-17 45-24L44-19Q0-12-44-19Z', '#9e2f3c', '#f9d776', 1.5);
    for (const [sx, sy] of [[0, -32], [0, -24]]) ellipse(context, sx, sy, 2.5, 2.5, '#f9d776');
  } else if (outfit === 'newyear') {
    shape(context, 'M-38-53Q-47-40-44-22Q-22-16 0-18Q22-16 44-22Q47-40 38-53Z', gradient(context, -53, 36, '#364675', '#222d4f'), INK, 2);
    shape(context, 'M-14-49L0-24L14-49Z', '#fff7eb', '#d9cbb8', 1.3);
    for (const [sx, sy] of [[-24, -34], [24, -34], [-18, -24], [18, -24]]) drawSpark(context, sx, sy, 3.6, '#f6cf65');
  }
}

function drawOutfitNeck(context, outfit, time) {
  if (outfit === 'santa') {
    shape(context, 'M-29-48Q-1-38 28-48L26-40Q0-31-27-41Z', '#b8322c', INK, 1.5);
    ellipse(context, 0, -35, 6.5, 6.5, '#f2c15a');
    drawSpark(context, 0, -35, 4.5, '#fff8e2');
  } else if (outfit === 'reindeer') {
    shape(context, 'M-29-48Q-1-38 28-48L26-40Q0-31-27-41Z', '#3b7b48', INK, 1.5);
    ellipse(context, 0, -34, 7.5, 7.5, '#f2c15a');
    shape(context, 'M-5-35Q0-32 5-35', null, '#9f6c1e', 1.4);
    ellipse(context, 0, -31, 1.6, 1.6, '#7a4d11');
  } else if (outfit === 'elf') {
    shape(context, 'M-30-48L-19-34L-9-44L0-32L9-44L19-34L30-48Q0-40-30-48Z', '#d6453a', INK, 1.5);
    for (const [bx, by] of [[-19, -33], [0, -31], [19, -33]]) ellipse(context, bx, by, 2.7, 2.7, '#f4c85d');
  } else if (outfit === 'winter') {
    shape(context, 'M-32-50Q0-38 32-50Q34-39 27-35Q0-27-27-35Q-34-39-32-50Z', gradient(context, -50, 22, '#c84b59', '#9d3240'), INK, 1.8);
    shape(context, 'M9-40Q19-35 20-16Q12-13 5-17Q5-31 1-37Z', '#b93f4d', INK, 1.6);
    shape(context, 'M7-16L6-10M12-15L12-9M17-16L18-10', null, '#fff4e6', 1.6);
    shape(context, 'M-22-43Q0-35 22-43', null, '#f7e5d2', 1.5);
  } else if (outfit === 'hanukkah') {
    shape(context, 'M-31-49Q0-38 31-49Q32-39 26-36Q0-28-26-36Q-32-39-31-49Z', '#f2f6fc', '#4f76ad', 1.6);
    shape(context, 'M-22-43Q0-35 22-43', null, '#3b71b3', 2);
    drawSpark(context, 0, -34, 5.5, '#f2c75b');
  } else if (outfit === 'diwali') {
    shape(context, 'M-29-48Q-1-38 28-48L26-40Q0-31-27-41Z', '#9e2f3c', '#f3c65f', 1.6);
    ellipse(context, 0, -34, 6.5, 6.5, '#f5c75d');
    drawSpark(context, 0, -34, 4.5, '#fff3c4');
  } else if (outfit === 'newyear') {
    shape(context, 'M-28-48Q-1-38 27-48L25-41Q0-32-26-41Z', '#243054', INK, 1.4);
    shape(context, 'M0-39L-15-46Q-18-38-15-31L0-37L15-31Q18-38 15-46Z', '#f4c756', INK, 1.5);
    ellipse(context, 0, -38, 4, 4, '#ffe794');
  } else if (outfit === 'sweater') {
    shape(context, 'M-29-48Q-1-38 28-48L26-40Q0-31-27-41Z', '#c9433d', INK, 1.5);
    ellipse(context, 0, -35, 6, 6, '#f6cf65');
    drawSpark(context, 0, -35, 4, '#fff8e2');
  } else {
    shape(context, 'M-29-48Q-1-38 28-48L26-40Q0-31-27-41Z', '#bc6854', '#91533f', 1.55);
    ellipse(context, 0, -35, 7, 7, '#ecbd6d');
    ellipse(context, 0, -35, 5, 5, '#f9d693');
    drawPaw(context, 0, -35, 7, '#b77d4b');
  }
  void time;
}

function drawOutfitHead(context, outfit, time) {
  if (outfit === 'santa') {
    context.save();
    context.translate(0, -135);
    context.rotate(-.1);
    shape(context, 'M-30 3Q-23-32 8-35Q27-35 39-14Q28-23 18-17Q24-4 30 3Z', gradient(context, -35, 39, '#d8453a', '#a92c25'), INK, 2.2);
    shape(context, 'M-33 1Q0-7 33 1Q36 11 28 13Q0 7-28 13Q-36 11-33 1Z', '#fff9f0', '#d8c3b0', 1.7);
    ellipse(context, 41, -12, 8.5, 8.5, '#fff9f0');
    context.strokeStyle = '#d8c3b0';
    context.lineWidth = 1.5;
    context.stroke();
    context.restore();
  } else if (outfit === 'reindeer') {
    for (const side of [-1, 1]) {
      context.save();
      context.translate(side * 22, -133);
      context.scale(side, 1);
      shape(context, 'M0 2Q4-22 18-35M6-15Q17-18 22-27M3-10Q-5-16-4-25', null, '#7a472b', 4.5);
      shape(context, 'M0 2Q4-22 18-35M6-15Q17-18 22-27M3-10Q-5-16-4-25', null, '#9c603d', 2.2);
      context.restore();
    }
    ellipse(context, -14, -135, 4, 2.5, '#46874e', -.4);
    ellipse(context, -6, -135, 4, 2.5, '#46874e', .4);
    ellipse(context, -10, -133, 2.6, 2.6, '#d63e35');
    // Glowing Rudolph nose
    const pulse = .5 + Math.sin(time * 5) * .25;
    ellipse(context, 0, -76, 13, 10, `rgba(235, 68, 56, ${pulse * .35})`);
    ellipse(context, 0, -76, 9.5, 7, '#de3c35');
    ellipse(context, -2.5, -78.5, 3, 1.5, '#ffb7b0', -.15);
  } else if (outfit === 'elf') {
    context.save();
    context.translate(0, -134);
    shape(context, 'M-28 4Q-14-35 2-41Q16-33 28 4Z', gradient(context, -41, 45, '#4b9658', '#316e3d'), INK, 2.1);
    shape(context, 'M-31 2L-20-6L-10 3L0-7L10 3L20-6L31 2L28 11Q0 5-28 11Z', '#d6453a', INK, 1.6);
    ellipse(context, 2, -42, 6, 6, '#f4c85d');
    context.restore();
  } else if (outfit === 'winter') {
    context.save();
    context.translate(0, -134);
    shape(context, 'M-31 4Q-28-28 0-30Q28-28 31 4Z', gradient(context, -30, 34, '#c84b59', '#9d3240'), INK, 2.1);
    shape(context, 'M-33 0Q0-7 33 0Q35 10 29 11Q0 6-29 11Q-35 10-33 0Z', '#fff6ea', '#d6c1ae', 1.6);
    ellipse(context, 0, -33, 8, 8, '#fff6ea');
    context.strokeStyle = '#d6c1ae';
    context.lineWidth = 1.4;
    context.stroke();
    context.restore();
  } else if (outfit === 'hanukkah') {
    context.save();
    context.translate(0, -134);
    shape(context, 'M-30 4Q-27-26 0-28Q27-26 30 4Z', gradient(context, -28, 32, '#3b71b3', '#284f82'), INK, 2.1);
    shape(context, 'M-32 0Q0-7 32 0Q34 9 28 10Q0 5-28 10Q-34 9-32 0Z', '#f4f7fc', '#b7c7de', 1.6);
    ellipse(context, 0, -31, 7, 7, '#f4f7fc');
    context.restore();
  } else if (outfit === 'diwali') {
    drawSpark(context, 0, -143, 7, '#f6c858');
    drawSpark(context, -14, -138, 4, '#f9dc84');
    drawSpark(context, 14, -138, 4, '#f9dc84');
  } else if (outfit === 'newyear') {
    context.save();
    context.translate(2, -135);
    context.rotate(.14);
    shape(context, 'M-21 5L0-40L21 5Q0 11-21 5Z', gradient(context, -40, 48, '#3d5187', '#232e52'), INK, 2);
    shape(context, 'M-15-9L14-12M-10-21L9-23', null, '#f4c756', 2.4);
    drawSpark(context, 0, -15, 5, '#ffe794');
    ellipse(context, 0, -42, 6.5, 6.5, '#f4c756');
    context.restore();
  }
}

export function drawBruno(context, x, ground, scale, pose = {}) {
  const { time = 0, lean = 0, squash = 0, sad = false, alpha = 1, outfit = 'classic' } = pose;
  const breath = Math.sin(time * 3.2) * 1.05;
  const blink = !sad && time % 4.7 > 4.51;
  context.save();
  context.globalAlpha *= alpha;
  context.translate(x, ground);
  context.scale(scale, scale);
  context.lineJoin = 'round';
  context.lineCap = 'round';
  ellipse(context, 0, -3, 60, 10, '#87523b22');
  ellipse(context, 0, -2, 46, 6, '#87523b15');
  context.transform(1 + squash * .42, 0, lean * .11, 1 - squash * .59, 0, breath);

  context.save();
  context.translate(44, -26);
  context.rotate(Math.sin(time * (sad ? 3 : 10)) * .14 + lean * .2);
  shape(context, 'M-5 10Q8-10 14-22Q20-33 30-34Q39-34 38-27Q46-24 41-16Q42-10 35-8Q33-2 26-1Q17 8 4 15Z', gradient(context, -34, 49, '#ffe9c8', '#ddaa7c'), INK, 2.3);
  shape(context, 'M16 4Q24-6 31-10', null, '#c4936d', 1.2);
  context.restore();

  shape(context, 'M-40-55Q-57-42-53-22Q-58-17-49-12Q-48-3-35-5Q-21 3 0-4Q23 3 37-5Q49-3 51-13Q57-18 51-26Q55-43 39-55Z', gradient(context, -55, 57, '#f5dabc', '#eac4a0'), INK, 2.5);
  shape(context, 'M-28-54Q-25-43-18-38Q-26-34-17-28Q-19-18-7-19Q0-12 7-19Q19-17 20-26Q27-30 20-36Q27-42 28-53Z', '#fff0d8');
  drawOutfitBody(context, outfit);
  for (const side of [-1, 1]) {
    context.save();
    context.scale(side, 1);
    shape(context, 'M13-15Q17-26 28-24Q42-24 46-12Q49-3 38-2H21Q11-2 13-15Z', '#f9dfbe', INK, 2);
    shape(context, 'M27-9Q25-6 25-3M35-9Q33-5 34-3', null, '#bb896a', 1.3);
    context.restore();
  }

  const earBounce = Math.sin(time * 6) * .035 - lean * .16 + squash * .2;
  drawEar(context, -1, earBounce - .02);
  drawEar(context, 1, earBounce + .018);
  const head = 'M-48-102Q-52-119-37-125Q-30-135-17-134Q-12-144-3-138Q4-146 15-137Q23-140 30-131Q44-132 50-116Q55-103 49-92Q61-80 53-73Q60-68 49-62Q49-55 38-54Q34-45 22-48Q12-42 1-47Q-13-42-22-48Q-37-46-41-54Q-53-54-52-63Q-62-68-54-75Q-60-81-49-92Z';
  shape(context, head, gradient(context, -144, 105, '#fff0d4', '#ffe6c8'), INK, 2.8);
  context.save();
  context.clip(new Path2D(head));
  shape(context, 'M-55-131Q-37-146-14-139Q-25-125-21-116Q-14-109-20-101Q-27-89-51-90Q-56-101-55-131Z', '#d99b70');
  shape(context, 'M15-144Q39-142 54-128L57-92Q43-89 31-96Q17-102 21-113Q23-122 15-144Z', '#d69a70');
  shape(context, 'M-52-116Q-41-130-29-129M26-130Q41-127 46-117', null, '#f4c09a', 1.9);
  context.restore();
  shape(context, 'M-6-135Q-16-128-11-122M6-137Q1-130 3-126', null, '#dfb18e', 1.4);
  shape(context, 'M-44-80Q-38-84-34-83M43-80Q39-84 35-83M-44-61Q-41-57-36-57M44-61Q41-57 36-57', null, '#e4b394', 1.5);
  ellipse(context, -37, -74, 9, 4.7, '#edac9c', -.1);
  ellipse(context, 37, -74, 9, 4.7, '#edac9c', .1);

  for (const side of [-1, 1]) {
    context.save();
    context.scale(side, 1);
    context.translate(24, 0);
    if (blink) {
      shape(context, 'M-6-90Q0-86 6-90', null, '#472c25', 2.4);
    } else {
      ellipse(context, 0, sad ? -89 : -90, sad ? 7 : 7.7, sad ? 8.7 : 9.9, '#4e2d26', side * .06);
      ellipse(context, side * -2.6, -93, 2.6, 2.9, '#fff7e7');
      ellipse(context, side * 3, -87, 1.15, 1.2, '#dbab89');
    }
    if (sad) shape(context, 'M-8-105Q-2-106 5-101', null, '#7d4b38', 2.3);
    else shape(context, 'M-5-104Q0-107 4-104', null, '#a46f51', 1.5);
    context.restore();
  }

  ellipse(context, -12, -71, 17.5, 12, '#fff6e3', -.17);
  ellipse(context, 12, -71, 17.5, 12, '#fff6e3', .17);
  if (sad) {
    shape(context, 'M-8-62Q0-73 8-62Q5-56 0-57Q-5-56-8-62Z', '#784438', '#603a30', 1.6);
  } else {
    shape(context, 'M-13-69Q0-64 13-69Q12-57 0-56Q-12-57-13-69Z', '#60352d');
    shape(context, 'M-7-63Q0-66 7-63Q8-53 1-51Q-7-51-7-63Z', '#ed9c9b', '#a66162', 1.3);
    shape(context, 'M0-60V-55', null, '#c2787a', 1);
  }
  shape(context, 'M-10-80Q0-84 10-80Q12-76 5-72Q0-68-5-72Q-12-76-10-80Z', '#53302a');
  ellipse(context, -2.5, -79, 3.5, 1.3, '#a47362', -.1);
  shape(context, 'M0-73V-69', null, '#603a30', 1.5);
  drawOutfitNeck(context, outfit, time);
  drawOutfitHead(context, outfit, time);
  context.restore();
}

export const items = {
  biscuit: { points: 10, color: '#a6583e' },
  toy: { points: 15, color: '#9c5071' },
  coffee: { points: 20, color: '#4d704b' },
  cookie: { points: 15, color: '#9c4560' },
  shield: { points: 15, color: '#42704e' },
  bone: { points: 50, color: '#996017' },
  bonus: { points: 15, color: '#996017' },
  sponge: { hazard: true },
  drop: { hazard: true },
  dryer: { hazard: true },
};

export function drawItem(context, kind, x, y, size, spin = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(spin);
  context.scale(size / 40, size / 40);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  if (kind === 'biscuit' || kind === 'bone' || kind === 'bonus') {
    const gold = kind !== 'biscuit';
    context.rotate(-.58);
    const bone = 'M-12-7C-21-17-28-7-23-1C-29 5-21 17-12 7H12C21 17 29 5 23-1C28-7 21-17 12-7Z';
    shape(context, bone, gradient(context, -13, 27, gold ? '#fff0a1' : '#f0c58d', gold ? '#ecad49' : '#cf905a'), gold ? '#ae742f' : '#9f663f', 1.9);
    shape(context, 'M-19-7Q-17-8-14-5Q-12-3-8-3H8Q12-3 15-6Q18-9 21-6', null, gold ? '#fff7c0' : '#ffe1af', 1.65);
    if (gold) {
      drawSpark(context, 0, 1, 4.7, '#fffbe0');
      drawSpark(context, -22, 15, 3.3, '#c98a32');
      drawSpark(context, 21, -15, 4.2, '#c98a32');
    } else {
      for (const [px, py] of [[-7, 2], [0, -1], [7, 2], [19, 4], [-20, 3]]) ellipse(context, px, py, 1.15, 1, '#b57748');
    }
  } else if (kind === 'cookie') {
    shape(context, 'M0 18C-4 14-19 5-19-5C-19-16-7-20 0-11C7-20 19-16 19-5C19 5 4 14 0 18Z', '#e4ae78', '#9f663f', 1.9);
    drawHeart(context, 0, -1, 30, '#cf7387');
    shape(context, 'M-5-2H5M0-7V3', null, '#fff8e9', 2.8);
  } else if (kind === 'shield') {
    shape(context, 'M0-19Q8-14 17-13V-3Q17 11 0 19Q-17 11-17-3V-13Q-8-14 0-19Z', gradient(context, -19, 38, '#e1efd4', '#9dbb88'), '#5a8052', 2);
    shape(context, 'M-12-9Q-5-10 0-13Q5-10 12-9', null, '#f7ffed', 1.7);
    drawPaw(context, 0, 2, 20, '#42704e');
  } else if (kind === 'toy') {
    ellipse(context, 0, 0, 16, 16, '#a4516a');
    ellipse(context, 0, -1, 14.4, 14.4, gradient(context, -16, 29, '#f7b9be', '#dc788f'));
    shape(context, 'M-13-7Q0-6 3 13M-3-14Q0-5 14-2', null, '#ffeddf', 3);
    ellipse(context, -6, -8, 4, 1.8, '#ffdfda', -.5);
    drawSpark(context, 17, -13, 4, '#c57787');
  } else if (kind === 'coffee') {
    shape(context, 'M4-13 9-23 17-21', null, '#607d57', 3);
    shape(context, 'M-13-10H13L10 14Q9 18 4 18H-4Q-9 18-10 14Z', gradient(context, -11, 29, '#fbe2bd', '#d39664'), '#a67551', 1.7);
    box(context, -14, -14, 28, 6, 2, '#f9efdc', '#a4785a', 1.5);
    shape(context, 'M-12-2Q-2 1 12-2L11 8Q0 11-11 8Z', '#a8bb8f');
    drawPaw(context, 0, 3, 9, '#fff5df');
    shape(context, 'M-8-6L-7-3M-6 10-5 14', null, '#ffecd0', 1.7);
  } else if (kind === 'sponge') {
    context.rotate(-.35);
    box(context, -16, -10, 32, 22, 6, '#d2ad5d', '#9a7640', 1.6);
    box(context, -16, -12, 32, 18, 5, '#f8e4a0', '#b1904d', 1.4);
    shape(context, 'M-13-8Q-6-10-1-9', null, '#fff4c3', 1.5);
    for (const [px, py, size] of [[-10, -3, 2], [-2, 1, 1.5], [4, -7, 1.5], [10, -2, 2.3], [6, 3, 1]]) ellipse(context, px, py, size, size * .69, '#d0aa59');
    ellipse(context, -17, -11, 3.7, 3.7, '#f9ffeb');
    ellipse(context, 14, 10, 3.7, 3.7, '#f8ffef');
    ellipse(context, 20, 6, 2.2, 2.2, '#f6fff1');
  } else if (kind === 'drop') {
    shape(context, 'M0-19C-4-13-14-3-14 5A14 14 0 0 0 14 5C14-3 4-13 0-19Z', gradient(context, -19, 36, '#bbdeda', '#78aeae'), '#577f83', 1.8);
    shape(context, 'M-4-7Q-10 1-9 5', null, '#e0f7ee', 2.3);
    ellipse(context, -7, 9, 1.6, 1.6, '#dcf4ec');
  } else if (kind === 'dryer') {
    context.rotate(-.17);
    shape(context, 'M1 4L7 15Q8 19 3 20H0Q-3 20-4 17L-9 2Z', '#cf8978', '#985c52', 1.8);
    shape(context, 'M-19-9L-6-12Q1-18 10-15Q19-13 20-5Q21 4 13 7Q4 10-3 5L-19 2Z', '#efa995', '#985c52', 1.8);
    box(context, -22, -10, 5, 13, 2, '#b97668', '#985c52', 1.2);
    shape(context, 'M1-10Q9-14 14-9M13-6v7M9-6v7', null, '#ffddca', 1.65);
    shape(context, 'M3 13 1 10', null, '#9c6257', 1.55);
  }
  context.restore();
}

export function drawShieldAura(context, x, ground, scale) {
  context.save();
  context.translate(x, ground - 55 * scale);
  context.scale(scale, scale);
  ellipse(context, 0, 0, 67, 64, '#edf8dc60');
  context.strokeStyle = '#629061';
  context.lineWidth = 2.5;
  context.stroke();
  drawSpark(context, 45, -47, 9, '#659461');
  drawSpark(context, -53, 36, 6, '#659461');
  context.restore();
}
