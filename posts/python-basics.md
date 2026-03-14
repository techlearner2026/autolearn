---
title: "Python 入门：30分钟学会基础语法"
date: "2025-03-14"
description: "Python编程快速入门，涵盖变量、循环、函数和面向对象基础。"
tags: ["Python", "编程入门", "后端"]
excerpt: "Python是最受欢迎的编程语言之一，语法简洁易懂。这篇文章带你30分钟掌握Python核心语法，包括数据类型、控制流、函数和类。"
---

## 为什么学 Python？

Python 是：
- ✅ 语法简单，接近英语
- ✅ 应用广泛（Web、AI、数据分析）
- ✅ 社区强大，资源丰富
- ✅ 就业需求大

## 环境搭建

### 安装 Python

访问 https://www.python.org/downloads/ 下载最新版本（3.10+）。

安装时勾选 "Add Python to PATH"。

验证安装：
```bash
python --version
# 输出: Python 3.x.x
```

### 代码编辑器

推荐 VSCode + Python 插件（Microsoft官方）。

---

## Python 基础语法

### 1. 变量与数据类型

```python
# 字符串
name = "小明"
message = 'Hello World'

# 数字
age = 25
price = 19.99

# 布尔值
is_student = True
is_working = False

# 列表（数组）
fruits = ["苹果", "香蕉", "橙子"]

# 字典（对象）
person = {
  "name": "小明",
  "age": 25,
  "city": "北京"
}
```

### 2. 条件语句

```python
age = 18

if age < 18:
  print("未成年人")
elif age == 18:
  print("刚好成年")
else:
  print("成年人")
```

### 3. 循环

```python
# for 循环
for i in range(5):  # 0,1,2,3,4
  print(i)

# 遍历列表
fruits = ["苹果", "香蕉"]
for fruit in fruits:
  print(fruit)

# while 循环
count = 0
while count < 3:
  print(count)
  count += 1
```

### 4. 函数

```python
def greet(name):
  """打招呼函数"""
  return f"Hello, {name}!"

# 调用
message = greet("小明")
print(message)  # Hello, 小明!
```

### 5. 类与对象

```python
class Dog:
  def __init__(self, name, age):
    self.name = name
    self.age = age

  def bark(self):
    return f"{self.name} 汪汪叫！"

# 创建对象
my_dog = Dog("小白", 3)
print(my_dog.bark())
```

---

## 实用代码示例

### 示例1：计算器

```python
def add(a, b):
  return a + b

def subtract(a, b):
  return a - b

result = add(10, 5)
print(result)  # 15
```

### 示例2：读取文件

```python
with open("test.txt", "r", encoding="utf-8") as file:
  content = file.read()
  print(content)
```

### 示例3：HTTP 请求

```python
import requests

response = requests.get("https://api.example.com/data")
if response.status_code == 200:
  data = response.json()
  print(data)
```

---

## 学习路径建议

1. **第1周**：掌握基础语法（本文内容）
2. **第2周**：学习函数和模块化
3. **第3周**：理解面向对象编程
4. **第4周**：做一个实战项目（如TODO应用）

---

## 常见问题

**Q: Python 2 还是 3？**
A: 必须学 Python 3，Python 2 已停止支持。

**Q: 需要什么基础？**
A: 零基础也能学，但有其他语言经验更快。

**Q: 能做什么项目？**
A: Web（Django/Flask）、数据分析（Pandas）、AI（TensorFlow/PyTorch）、自动化脚本等。

---

**开始写你的第一行 Python 代码吧！** 打开终端，输入 `python` 进入交互式环境，试试上面的例子。
