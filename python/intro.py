# Introduction to python 
print("Hello World")

# Operators
#1. Arithmetic Operators
a = 10
b = 4

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
print(a ** b)

# 2. Comparison Opeartors

print(a > b)
print(a < b)
print(a >= b)
print(a <= b)
print(a == b)
print(a != b)


# Logical Operators == and, or, not
age = 15
hasID = True

print( age and hasID)
print(age or hasID)
print(not hasID)


# f-string
name = "Omollo"
price = 1500

print(f"Hello, {name}!")
print(f"Your Price is, Ksh. {price}")

# Mini-Project-- A receipt calculator
item = "Laptop"
unit_price = 28000
quantity = 3
TAX_RATE = 0.16

subtotal = unit_price * quantity
tax = subtotal * TAX_RATE
total = subtotal + tax

print("=" * 30)
print(f"{item} x{quantity}")
print(f"subtotal: {subtotal}")
print(f"Tax (16%): {tax}")
print(f"TOTAL:    {total}")
print("=" * 30)


