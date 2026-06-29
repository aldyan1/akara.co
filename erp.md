# ERD AKARA.CO

## USERS

id (PK)
full_name
email
phone
password
role
avatar
created_at
updated_at

RELATIONSHIP:
1 User memiliki banyak Order
1 User memiliki banyak Wishlist
1 User memiliki banyak Review
1 User memiliki 1 Cart

## CATEGORIES

id (PK)
name
slug
description
created_at
updated_at

RELATIONSHIP:
1 Category memiliki banyak Product

## PRODUCTS

id (PK)
category_id (FK)

name
slug
description

price
promo_price

stock

frame_type
color

thumbnail

status

created_at
updated_at

RELATIONSHIP:
1 Product milik 1 Category
1 Product memiliki banyak Image
1 Product memiliki banyak Review
1 Product dapat masuk banyak CartItem
1 Product dapat masuk banyak OrderItem
1 Product dapat masuk banyak Wishlist

## PRODUCT_IMAGES

id (PK)
product_id (FK)

image_url

created_at

RELATIONSHIP:
Banyak Image milik 1 Product

## PROMOS

id (PK)

title

discount_percent

start_date
end_date

status

created_at

RELATIONSHIP:
1 Promo dapat digunakan banyak Product

## PRODUCT_PROMOS

id (PK)

product_id (FK)
promo_id (FK)

RELATIONSHIP:
Many to Many

## CARTS

id (PK)

user_id (FK)

created_at
updated_at

RELATIONSHIP:
1 User memiliki 1 Cart
1 Cart memiliki banyak CartItem

## CART_ITEMS

id (PK)

cart_id (FK)
product_id (FK)

quantity

created_at

RELATIONSHIP:
Banyak CartItem milik 1 Cart
Banyak CartItem mengacu ke 1 Product

## WISHLISTS

id (PK)

user_id (FK)
product_id (FK)

created_at

RELATIONSHIP:
Banyak Wishlist milik User
Banyak Wishlist mengacu Product

## ORDERS

id (PK)

user_id (FK)

order_number

subtotal
shipping_cost
total_amount

payment_method

payment_status

status

recipient_name
recipient_phone

province
city

address

postal_code

midtrans_order_id

snap_token

created_at
updated_at

RELATIONSHIP:
1 User memiliki banyak Order
1 Order memiliki banyak OrderItem
1 Order memiliki 1 Payment

## ORDER_ITEMS

id (PK)

order_id (FK)
product_id (FK)

product_name
product_price

quantity

subtotal

created_at

RELATIONSHIP:
Banyak OrderItem milik 1 Order
Banyak OrderItem mengacu Product

## PAYMENTS

id (PK)

order_id (FK)

transaction_id

payment_type

gross_amount

transaction_status

fraud_status

paid_at

created_at

RELATIONSHIP:
1 Payment milik 1 Order

## REVIEWS

id (PK)

user_id (FK)
product_id (FK)

rating

comment

created_at

RELATIONSHIP:
1 User dapat memberi banyak Review
1 Product memiliki banyak Review

## BANNERS

id (PK)

title

subtitle

image

button_text

button_link

status

created_at

## CONTACT_MESSAGES

id (PK)

name
email
phone

message

created_at
