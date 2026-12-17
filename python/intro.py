# # Introduction to python 
# print("Hello World")

# # Operators
# #1. Arithmetic Operators
# a = 10
# b = 4

# print(a + b)
# print(a - b)
# print(a * b)
# print(a / b)
# print(a % b)
# print(a ** b)

# # 2. Comparison Opeartors

# print(a > b)
# print(a < b)
# print(a >= b)
# print(a <= b)
# print(a == b)
# print(a != b)


# # Logical Operators == and, or, not
# age = 15
# hasID = True

# print( age and hasID)
# print(age or hasID)
# print(not hasID)


# # f-string
# name = "Omollo"
# price = 1500

# print(f"Hello, {name}!")
# print(f"Your Price is, Ksh. {price}")

# # Mini-Project-- A receipt calculator
# item = "Laptop"
# unit_price = 28000
# quantity = 3
# TAX_RATE = 0.16

# subtotal = unit_price * quantity
# tax = subtotal * TAX_RATE
# total = subtotal + tax

# print("=" * 30)
# print(f"{item} x{quantity}")
# print(f"subtotal: {subtotal}")
# print(f"Tax (16%): {tax}")
# print(f"TOTAL:    {total}")
# print("=" * 30)


# # Decision Making
# # 1. If statement
# temperature = 30
# if temperature >= 30:
#     print("It is very hot")

# # if else
# age = 16
# if age >=16:
#     print("Adult")
# else:
#     print("Minor")


# # Nested if
# score = 78
# if score >= 90:
#     grade = "A"
# elif score >= 80:
#     grade = "B"
# elif score >= 70:
#     grade = "C"
# elif score >= 60:
#     grade = "D"
# elif score >= 50:
#     grade = "E"
# elif score < 50:
#     grade = "F"
# else:
#     print("Invalid Score")

# print(f"Your Score is {score} and grade is {grade}")


# # combining Conditions
# age3 = 22
# has_ID = True
# is_member = False

# if age3 >= 18 and has_ID:
#     print("Entry Allowed")
# if is_member or age < 12:
#     print("Discount Applies")
# else:
#     print("full Price")

# if not is_member:
#     print("Invite them to Join")


# status = "Shipped"

# match status:
#     case "Delivered":
#         print("Order Complete")
#     case "Shipped":
#         print("Order in Progress")
#     case "Cancelled":
#         print("Order closed without sale")
#     case _:
#         print("Unkown status")

# # example 3: find whether a year is leap year or not
# # a leap year is year that is divisible by 4, except centuries unless divisible by 400
# year = 2022
# if (year % 4 == 0 and year % 100 !=0 ) or year % 400 ==0:
#     print(year, "is a leap year")
# else:
#     print(year, "is not a leap year")


# # assignment 
# # 1. COmbine logical operators to find grade of a given score
# #2. Use the if and logical operators to calculate the Body Mass Index(BMI) of a



# Loops
#  1. For loop
for i in range(5):
    print(i, end=" ")


print()

for i in range(1, 6):
    print(i, end=" ")





# 2. While loop
count = 1
while count <=3:
    print("count is ", count)
    count +=1
print("Done!")

# interest rate and how long it would take to double the money
balance = 1000
years = 0
while balance < 2000:
    balance *= 1.07
    years +=1
print(f"{years} years to double")


# Break and continue
for n in range(1, 10):
    if n == 3:
        continue
    if n ==7:
        break
    print(n, end=" ")
print()

# print Prime numbers and tell whether the number is prime or not

n = 29

for s in range(2, n):
    if n % s ==0:
        print(n, "is not a prime number")
        break
    else:
        print(n, "is a prime number")

print()
print()

for i in range(2, 30):
    if i % 2 == 0 and i !=2:
        print(i, "is not a prime number")
       
    elif i % 3 ==0 and i !=3:
        print(i, "is not a prime number")
    else:
        print(i, "is a prime number")

# Assignment
# Print  multiplication table of any number up to 12
# print sum of all numbers from 1 to 100
# count the number of prime numbers from 1 to 3
