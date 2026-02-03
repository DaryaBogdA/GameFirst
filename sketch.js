let level = 1;
let score = 0;
let timeLeft = 30;
let gameTime = 30;
let gameState = 'menu';
let shapes = [];
let zones = [];
let timer;
let levelDescription = '';
let shapesToSort = 10;
let sortedCount = 0;
let maxMistakes = 3;
let mistakes = 0;
let conveyorSpeed = 2.5;
let lostFigures = 0;
let conveyorY = 300;
let gameEnded = false;
let lastErrorTime = 0;
let errorFlashDuration = 500;

let successParticles = [];
let errorParticles = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textSize(24);
  textAlign(CENTER, CENTER);
  noLoop();
  initLevel();
}

function initLevel() {
  gameEnded = false;
  shapes = [];
  zones = [];
  sortedCount = 0;
  mistakes = 0;
  lostFigures = 0;
  timeLeft = gameTime;
  lastErrorTime = 0;
  
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    if (gameState === 'playing' && !gameEnded) {
      timeLeft--;
      if (timeLeft <= 0) {
        gameEnded = true;
        gameState = 'gameOver';
        clearInterval(timer);
      }
    }
  }, 1000);
  
  createShapes();
  createZones();
  
  loop();
}

function createShapes() {
  shapes = [];
  
  for (let i = 0; i < shapesToSort; i++) {
    let x = -50 - i * 120;
    let y = conveyorY;
    
    let shapeType, colorType, sizeType;
    
    if (level === 1) {
      shapeType = 'circle';
      colorType = floor(random(0, 3));
      sizeType = 2;
      levelDescription = 'Сортируй по ЦВЕТУ!\nКрасные, Синие, Зелёные';
      shapesToSort = 8;
    } 
    else if (level === 2) {
      shapeType = ['circle', 'square', 'triangle'][floor(random(0, 3))];
      colorType = 0;
      sizeType = 2;
      levelDescription = 'Сортируй по ФОРМЕ!\nКруги, Квадраты, Треугольники';
      shapesToSort = 9;
    }
    else if (level === 3) {
      shapeType = 'circle';
      colorType = 4;
      sizeType = floor(random(0, 3));
      levelDescription = 'Сортируй по РАЗМЕРУ!\nМаленькие, Средние, Большие';
      shapesToSort = 8;
    }
    else if (level === 4) {
      shapeType = ['circle', 'square', 'triangle'][floor(random(0, 3))];
      colorType = floor(random(0, 3));
      sizeType = 2;
      levelDescription = 'Сортируй по ЦВЕТУ и ФОРМЕ!';
      shapesToSort = 12;
    }
    else if (level === 5) {
      shapeType = ['circle', 'square', 'triangle'][floor(random(0, 3))];
      colorType = floor(random(0, 3));
      sizeType = floor(random(0, 3));
      levelDescription = 'Сортируй по ВСЕМУ!\nЦвет, Форма, Размер';
      shapesToSort = 15;
      gameTime = 45;
      timeLeft = 45;
    }
    
    shapes.push({
      x: x,
      y: y,
      type: shapeType,
      color: colorType,
      size: sizeType,
      dragging: false,
      sorted: false,
      lost: false,
      isOnConveyor: true,
      isError: false
    });
  }
}

function createZones() {
  textAlign(CENTER, CENTER);
  zones = [];
  
  if (level === 1) {
    zones.push({x: 200, y: 100, width: 120, height: 80, type: 'color', value: 0, label: 'Красные', color: color(255, 150, 150, 180)});
    zones.push({x: 400, y: 100, width: 120, height: 80, type: 'color', value: 1, label: 'Синие', color: color(150, 150, 255, 180)});
    zones.push({x: 600, y: 100, width: 120, height: 80, type: 'color', value: 2, label: 'Зелёные', color: color(150, 255, 150, 180)});
  }
  else if (level === 2) {
    zones.push({x: 200, y: 100, width: 120, height: 80, type: 'shape', value: 'circle', label: 'Круги', color: color(200, 200, 200, 180)});
    zones.push({x: 400, y: 100, width: 120, height: 80, type: 'shape', value: 'square', label: 'Квадраты', color: color(200, 200, 200, 180)});
    zones.push({x: 600, y: 100, width: 120, height: 80, type: 'shape', value: 'triangle', label: 'Треугольники', color: color(200, 200, 200, 180)});
  }
  else if (level === 3) {
    zones.push({x: 200, y: 100, width: 120, height: 80, type: 'size', value: 0, label: 'Маленькие', color: color(255, 220, 100, 180)});
    zones.push({x: 400, y: 100, width: 120, height: 80, type: 'size', value: 1, label: 'Средние', color: color(255, 200, 100, 180)});
    zones.push({x: 600, y: 100, width: 120, height: 80, type: 'size', value: 2, label: 'Большие', color: color(255, 180, 100, 180)});
  }
  else if (level === 4) {
    let colors = ['Красные', 'Синие', 'Зелёные'];
    let shapeNames = ['Круги', 'Квадраты', 'Треугольники'];
    let yPos = 100;
    
    for (let c = 0; c < 3; c++) {
      for (let s = 0; s < 3; s++) {
        zones.push({
          x: 150 + s * windowWidth / 3, 
          y: yPos + c * windowHeight / 5, 
          width: 140, 
          height: 70, 
          type: 'color+shape',
          colorValue: c,
          shapeValue: ['circle', 'square', 'triangle'][s],
          label: colors[c] + '\n' + shapeNames[s],
          color: [color(255, 200, 200, 180), color(200, 200, 255, 180), color(200, 255, 200, 180)][c]
        });
      }
    }
  textAlign(LEFT, TOP);
  }
  else if (level === 5) {
    let yPos = 70;
    zones.push({x: 150, y: yPos, width: 100, height: 60, type: 'all', colorValue: 0, shapeValue: 'circle', sizeValue: 0, label: 'Кр+Кр+М', color: color(255, 150, 150, 180)});
    zones.push({x: 300, y: yPos, width: 100, height: 60, type: 'all', colorValue: 0, shapeValue: 'square', sizeValue: 1, label: 'Кр+Кв+С', color: color(255, 180, 180, 180)});
    zones.push({x: 450, y: yPos, width: 100, height: 60, type: 'all', colorValue: 0, shapeValue: 'triangle', sizeValue: 2, label: 'Кр+Тр+Б', color: color(255, 210, 210, 180)});
    
    zones.push({x: 150, y: yPos + 80, width: 100, height: 60, type: 'all', colorValue: 1, shapeValue: 'circle', sizeValue: 1, label: 'С+Кр+С', color: color(150, 150, 255, 180)});
    zones.push({x: 300, y: yPos + 80, width: 100, height: 60, type: 'all', colorValue: 1, shapeValue: 'square', sizeValue: 2, label: 'С+Кв+Б', color: color(180, 180, 255, 180)});
    zones.push({x: 450, y: yPos + 80, width: 100, height: 60, type: 'all', colorValue: 1, shapeValue: 'triangle', sizeValue: 0, label: 'С+Тр+М', color: color(210, 210, 255, 180)});
    
    zones.push({x: 150, y: yPos + 160, width: 100, height: 60, type: 'all', colorValue: 2, shapeValue: 'circle', sizeValue: 2, label: 'З+Кр+Б', color: color(150, 255, 150, 180)});
    zones.push({x: 300, y: yPos + 160, width: 100, height: 60, type: 'all', colorValue: 2, shapeValue: 'square', sizeValue: 0, label: 'З+Кв+М', color: color(180, 255, 180, 180)});
    zones.push({x: 450, y: yPos + 160, width: 100, height: 60, type: 'all', colorValue: 2, shapeValue: 'triangle', sizeValue: 1, label: 'З+Тр+С', color: color(210, 255, 210, 180)});
  }
}

function draw() {
  textAlign(LEFT, TOP);
  background(240, 248, 255);
  
  drawConveyor();
  
  if (gameState === 'playing' || gameState === 'gameOver') {
    for (let zone of zones) {
      fill(zone.color);
      stroke(0, 100);
      strokeWeight(2);
      rect(zone.x - zone.width/2, zone.y - zone.height/2, zone.width, zone.height, 10);
      
      fill(0);
      noStroke();
      textSize(14);
      textAlign(CENTER, CENTER);
      let lines = zone.label.split('\n');
      for (let i = 0; i < lines.length; i++) {
        text(lines[i], zone.x, zone.y - (lines.length-1)*8 + i*16);
      }
    }
  }
  
  if (gameState === 'menu') {
    drawMenu();
  } 
  else if (gameState === 'playing') {
    drawGame();
  } 
  else if (gameState === 'gameOver') {
    drawGameOver();
  }
  
  for (let i = successParticles.length - 1; i >= 0; i--) {
    successParticles[i].update();
    successParticles[i].display();
    if (successParticles[i].alpha <= 0) successParticles.splice(i, 1);
  }
  
  for (let i = errorParticles.length - 1; i >= 0; i--) {
    errorParticles[i].update();
    errorParticles[i].display();
    if (errorParticles[i].alpha <= 0) errorParticles.splice(i, 1);
  }
}

function drawConveyor() {
  fill(220, 220, 240);
  stroke(100, 100, 150);
  strokeWeight(2);
  rect(0, conveyorY - 40, width, 80, 10);
  
  stroke(150, 150, 200);
  strokeWeight(1);
  for (let i = 0; i < width; i += 40) {
    line(i, conveyorY - 30, i + 20, conveyorY - 10);
    line(i, conveyorY + 30, i + 20, conveyorY + 10);
  }
  
  fill(100, 100, 150);
  triangle(width - 50, conveyorY, width - 30, conveyorY - 15, width - 30, conveyorY + 15);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function drawMenu() {
  textAlign(CENTER, TOP);
  fill(40, 40, 80);
  textSize(48);
  text('Конвейер Сортировки', width/2, height/4);
  
  textSize(24);
  fill(80, 80, 120);
  text('Собирай фигуры пока они на конвейере!', width/2, height/4 + 50);
  
  fill(70, 130, 180);
  noStroke();
  rect(width/2 - 100, height/2, 200, 60, 20);
  fill(255);
  textSize(28);
  text('Начать', width/2, height/2 + 35);
  
  textSize(18);
  fill(60, 60, 100);
  text('Кликни на фигуру и перетащи в правильную зону', width/2, height/2 + 120);
  
  textSize(20);
  text('Уровень: ' + level, width/2, height/2 + 160);
  
  if (score > 0) {
    textSize(22);
    fill(46, 139, 87);
    text('Рекорд: ' + score + ' очков', width/2, height/2 + 200);
  }
}

function drawGame() {
  fill(70, 130, 180, 200);
  noStroke();
  rect(0, 0, width, 80);
  
  fill(255);
  textSize(22);
  text('Уровень ' + level + ': ' + levelDescription.split('\n')[0], width/2, 15);
  if (levelDescription.includes('\n')) {
    textSize(16);
    text(levelDescription.split('\n')[1], width/2, 40);
  }
  
  textSize(18);
  text('Счёт: ' + score, 100, 30);
  
  let timeColor = timeLeft > 10 ? color(255) : color(255, 100, 100);
  fill(timeColor);
  text('Время: ' + timeLeft, width - 120, 30);
  
  fill(255);
  text('Упущено: ' + lostFigures + '/5', width/2, 65);
  
  let progress = sortedCount / shapesToSort;
  fill(255, 165, 0);
  noStroke();
  rect(50, 50, progress * (width - 100), 10);
  stroke(255);
  strokeWeight(2);
  noFill();
  rect(50, 50, width - 100, 10);
  
  handleConveyorMovement();
  
  for (let shape of shapes) {
    if (!shape.lost && !shape.sorted) {
      fill(0, 50);
      noStroke();
      ellipse(shape.x + 5, shape.y + 5, getShapeSize(shape.size) * 0.8, getShapeSize(shape.size) * 0.8);
      
      fill(getShapeColor(shape.color));
      
      let size = getShapeSize(shape.size);
      
      let strokeColor = color(0);
      if (shape.isError) {
        let timeSinceError = millis() - lastErrorTime;
        if (timeSinceError < errorFlashDuration) {
          let alpha = 255 * (1 - timeSinceError / errorFlashDuration);
          strokeColor = color(255, 0, 0, alpha);
        } else {
          shape.isError = false;
        }
      }
      
      stroke(strokeColor);
      strokeWeight(shape.isError ? 4 : 2);
      
      if (shape.type === 'circle') {
        ellipse(shape.x, shape.y, size, size);
      } 
      else if (shape.type === 'square') {
        let round = shape.size === 2 ? 10 : 5;
        rect(shape.x - size/2, shape.y - size/2, size, size, round);
      } 
      else if (shape.type === 'triangle') {
        beginShape();
        vertex(shape.x, shape.y - size/2);
        vertex(shape.x - size/2, shape.y + size/2);
        vertex(shape.x + size/2, shape.y + size/2);
        endShape(CLOSE);
      }
      
      if (!shape.dragging) {
        let isHovering = false;
        if (shape.type === 'circle') {
          isHovering = dist(mouseX, mouseY, shape.x, shape.y) < size/2;
        } else if (shape.type === 'square') {
          isHovering = mouseX > shape.x - size/2 && mouseX < shape.x + size/2 &&
                       mouseY > shape.y - size/2 && mouseY < shape.y + size/2;
        } else if (shape.type === 'triangle') {
          isHovering = dist(mouseX, mouseY, shape.x, shape.y) < size/2;
        }
        
        if (isHovering) {
          noFill();
          stroke(255, 215, 0, 150);
          strokeWeight(4);
          if (shape.type === 'circle') {
            ellipse(shape.x, shape.y, size + 10, size + 10);
          } else if (shape.type === 'square') {
            let round = shape.size === 2 ? 10 : 5;
            rect(shape.x - size/2 - 5, shape.y - size/2 - 5, size + 10, size + 10, round);
          } else if (shape.type === 'triangle') {
            beginShape();
            vertex(shape.x, shape.y - size/2 - 5);
            vertex(shape.x - size/2 - 5, shape.y + size/2 + 5);
            vertex(shape.x + size/2 + 5, shape.y + size/2 + 5);
            endShape(CLOSE);
          }
        }
      }
    }
  }
}

function handleConveyorMovement() {
  for (let i = shapes.length - 1; i >= 0; i--) {
    let shape = shapes[i];
    
    if (shape.isOnConveyor && !shape.sorted && !shape.dragging && !shape.lost) {
      shape.x += conveyorSpeed;
      
      if (shape.x > width + 50) {
        lostFigures++;
        shape.lost = true;
        
        lastErrorTime = millis();
        for (let s of shapes) {
          if (!s.sorted && !s.dragging && !s.lost) {
            s.isError = true;
          }
        }
        
        if (lostFigures >= 5 && !gameEnded) {
          gameEnded = true;
          gameState = 'gameOver';
          clearInterval(timer);
        }
      }
    }
  }
  
  if (!gameEnded) {
    let completedCount = shapes.filter(s => s.sorted || s.lost).length;
    if (completedCount >= shapesToSort) {
      gameEnded = true;
      gameState = 'gameOver';
      clearInterval(timer);
    }
  }
}

function drawGameOver() {
  textAlign(CENTER, TOP);
  fill(255, 240, 200);
  noStroke();
  rect(0, 0, width, height);
  
  let won = lostFigures < 5;
  
  fill(40, 40, 80);
  textSize(42);
  text(won ? 'Уровень пройден!' : 'Уровень проигран!', width/2, height/4);
  
  textSize(28);
  fill(70, 130, 180);
  text('Упущено: ' + lostFigures + '/5', width/2, height/4 + 60);
  
  fill(46, 139, 87);
  text('Отсортировано: ' + sortedCount + '/' + shapesToSort, width/2, height/4 + 100);
  
  fill(220, 20, 60);
  text('Время: ' + (gameTime - timeLeft) + ' сек', width/2, height/4 + 140);
  
  fill(139, 0, 139);
  text('Ошибок: ' + mistakes, width/2, height/4 + 180);
  
  if (won) {
    fill(70, 130, 180);
    rect(width/2 - 120, height/2 + 40, 240, 60, 20);
    fill(255);
    textSize(26);
    text('Следующий уровень', width/2, height/2 + 75);
  } else {
    fill(255, 100, 100);
    rect(width/2 - 120, height/2 + 40, 240, 60, 20);
    fill(255);
    textSize(26);
    text('Повторить уровень', width/2, height/2 + 75);
  }
  
  fill(120, 120, 180);
  rect(width/2 - 120, height/2 + 120, 240, 60, 20);
  fill(255);
  text('В меню', width/2, height/2 + 155);
  
  textSize(18);
  fill(80, 80, 120);
  text('Успевай собирать фигуры пока они на конвейере!', width/2, height - 50);
}

function mousePressed() {
  if (gameState === 'menu') {
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
        mouseY > height/2 && mouseY < height/2 + 60) {
      gameState = 'playing';
      initLevel();
    }
    return;
  }
  
  if (gameState === 'gameOver') {
    if (mouseX > width/2 - 120 && mouseX < width/2 + 120) {
      if (mouseY > height/2 + 40 && mouseY < height/2 + 100) {
        let won = lostFigures < 5;
        
        if (won) {
          level++;
          if (level > 5) level = 1;
        }
        gameState = 'playing';
        initLevel();
      } 
      else if (mouseY > height/2 + 120 && mouseY < height/2 + 180) {
        gameState = 'menu';
        level = 1;
        score = 0;
        gameTime = 30;
      }
    }
    return;
  }
  
  if (gameEnded) return;
  
  for (let shape of shapes) {
    if (!shape.sorted && !shape.dragging && !shape.lost) {
      let size = getShapeSize(shape.size);
      let hit = false;
      
      if (shape.type === 'circle') {
        hit = dist(mouseX, mouseY, shape.x, shape.y) < size/2;
      } 
      else if (shape.type === 'square') {
        hit = mouseX > shape.x - size/2 && mouseX < shape.x + size/2 &&
              mouseY > shape.y - size/2 && mouseY < shape.y + size/2;
      } 
      else if (shape.type === 'triangle') {
        hit = dist(mouseX, mouseY, shape.x, shape.y) < size/2;
      }
      
      if (hit) {
        shape.dragging = true;
        shape.offsetX = mouseX - shape.x;
        shape.offsetY = mouseY - shape.y;
        shape.isOnConveyor = false;
        shape.startX = shape.x;
        shape.startY = shape.y;
        break;
      }
    }
  }
}

function mouseDragged() {
  if (gameEnded) return;
  
  for (let shape of shapes) {
    if (shape.dragging) {
      shape.x = mouseX - shape.offsetX;
      shape.y = mouseY - shape.offsetY;
    }
  }
}

function mouseReleased() {
  if (gameEnded) return;
  
  for (let shape of shapes) {
    if (shape.dragging) {
      let correctZone = null;
      let zoneFound = false;
      
      for (let zone of zones) {
        if (shape.x > zone.x - zone.width/2 && 
            shape.x < zone.x + zone.width/2 && 
            shape.y > zone.y - zone.height/2 && 
            shape.y < zone.y + zone.height/2) {
          
          zoneFound = true;
          
          let correct = false;
          
          if (zone.type === 'color') {
            correct = shape.color === zone.value;
          } 
          else if (zone.type === 'shape') {
            correct = shape.type === zone.value;
          } 
          else if (zone.type === 'size') {
            correct = shape.size === zone.value;
          } 
          else if (zone.type === 'color+shape') {
            correct = shape.color === zone.colorValue && shape.type === zone.shapeValue;
          } 
          else if (zone.type === 'all') {
            correct = shape.color === zone.colorValue && 
                     shape.type === zone.shapeValue && 
                     shape.size === zone.sizeValue;
          }
          
          if (correct) {
            correctZone = zone;
            break;
          }
        }
      }
      
      if (correctZone) {
        shape.sorted = true;
        shape.dragging = false;
        sortedCount++;
        score += 10 * level;
        
        createParticles(shape.x, shape.y, true);
      } 
      else {
        shape.dragging = false;
        
        if (zoneFound) {
          mistakes++;
          lastErrorTime = millis();
          shape.isError = true;
          createParticles(shape.x, shape.y, false);
        }
        
        shape.isOnConveyor = true;
        shape.x = -50;
        shape.y = conveyorY;
      }
      
      shape.dragging = false;
    }
  }
}

function getShapeColor(colorIndex) {
  const colors = [
    color(255, 80, 80),
    color(80, 80, 255),
    color(80, 255, 80),
    color(255, 255, 80),
    color(255, 165, 0)
  ];
  return colors[colorIndex] || color(200, 200, 200);
}

function getShapeSize(sizeIndex) {
  const sizes = [40, 60, 80];
  return sizes[sizeIndex] || 60;
}

function createParticles(x, y, isSuccess) {
  let count = isSuccess ? 15 : 10;
  let colorSet = isSuccess ? 
    [color(255, 255, 100), color(100, 255, 100), color(100, 200, 255)] :
    [color(255, 100, 100), color(255, 150, 50)];
  
  for (let i = 0; i < count; i++) {
    let p = {
      x: x,
      y: y,
      vx: random(-3, 3),
      vy: random(-5, -1),
      size: random(3, 8),
      alpha: 255,
      color: random(colorSet),
      update: function() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2;
        this.alpha -= 5;
      },
      display: function() {
        fill(red(this.color), green(this.color), blue(this.color), this.alpha);
        noStroke();
        ellipse(this.x, this.y, this.size, this.size);
      }
    };
    
    if (isSuccess) successParticles.push(p);
    else errorParticles.push(p);
  }
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    initLevel();
  }
  if (key === 'm' || key === 'M') {
    gameState = 'menu';
  }
  if (key === '1') { level = 1; initLevel(); }
  if (key === '2') { level = 2; initLevel(); }
  if (key === '3') { level = 3; initLevel(); }
  if (key === '4') { level = 4; initLevel(); }
  if (key === '5') { level = 5; initLevel(); }
}

// Touch support for мобильных устройств
function touchStarted() {
  mousePressed();
  return false;
}

function touchMoved() {
  mouseDragged();
  return false;
}

function touchEnded() {
  mouseReleased();
  return false;
}