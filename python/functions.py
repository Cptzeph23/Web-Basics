
# def greet(name):
#     return f" Hello, {name} "

# message = greet("Paul")
# print(message)

# print(greet("Brian"))


# # return vs print
# def add_print(a, b):   
#     print(a + b)              # shows it, but gives back none

# def add_return(a, b):
#     return a + b             # gives the value back so you can reuse it.


# x = add_return(2, 3)
# print(x)

# y = add_print(2, 3)
# print(y)


# def summariz(numbers):
#     return min(numbers), max(numbers), sum(numbers) / len(numbers)

# low, high, mean = summariz([42, 71, 90, 45, 68])
# print(low)
# print(high)
# print(round(mean, 2))


# # *args and **kwargs  -- flexible argument.

# def total(*numbers):
#     tuple
#     return sum(numbers)
# print(total(1, 2), total(1,2,3,4))


# def describe(**info):
#     for key, value in info.items():
#         print(f"{key}: {value}")
# describe(name="Johnte", City="Kampala", age=29)



# # random numbers 
import random 
random.seed(42)

print(random.randint(1, 6))
print(random.choice(["red", "green", "blue"]))

deck = [1,2,3,4,5]
random.shuffle(deck)

print(deck, random.sample(range(100), 3))


# Date and time
from datetime import date, datetime, timedelta

d = date(2024, 8, 23)
print(d.strftime("%A %d %B %Y"))
print(d + timedelta(days=30))
print((date(2025, 6, 30) - date(2023, 1, 1)).days)

parsed = datetime.strptime("2024-08-23 14:30", "%Y-%m-%d %H:%M")
print(parsed.year, parsed.month, parsed.hour)





