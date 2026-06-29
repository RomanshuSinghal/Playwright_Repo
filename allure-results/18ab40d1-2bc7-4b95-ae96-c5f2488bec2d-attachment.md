# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Cart_Product_Added.spec.ts >> Cart Product Added >> Verify Cart Product Added
- Location: tests/DashboardTest/UI_Cart_Product_Added.spec.ts:33:9

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as Dr. Natalia Rowe
  - generic [ref=e47]:
    - list [ref=e48]:
      - listitem [ref=e49] [cursor=pointer]
      - listitem [ref=e50] [cursor=pointer]
      - listitem [ref=e51] [cursor=pointer]
    - generic [ref=e52]:
      - generic:
        - generic [ref=e53]:
          - heading "AutomationExercise" [level=1] [ref=e54]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=e55]
          - paragraph [ref=e56]:
            - text: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
            - link "Automation exercise platform" [ref=e57] [cursor=pointer]:
              - img [ref=e59]
              - text: Automation exercise platform
          - link "Test Cases" [ref=e61] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e62]
          - link "APIs list for practice" [ref=e63] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e64]
        - img "demo website for practice" [ref=e66]
    - link "" [ref=e67] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e68]: 
    - link "" [ref=e69] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e70]: 
  - generic [ref=e73]:
    - generic [ref=e75]:
      - heading "Category" [level=2] [ref=e76]
      - generic [ref=e77]:
        - heading " Women" [level=4] [ref=e80]:
          - link " Women" [ref=e81] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e83]: 
            - text: Women
        - heading " Men" [level=4] [ref=e86]:
          - link " Men" [ref=e87] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e89]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e92]:
          - link " Kids" [ref=e93] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e95]: 
            - text: Kids
      - insertion [ref=e97]:
        - generic [ref=e100]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e102]: Discover more
          - link "API testing tools" [ref=e103] [cursor=pointer]:
            - generic "API testing tools" [ref=e104]
            - img [ref=e106]
          - link "Test case management" [ref=e108] [cursor=pointer]:
            - generic "Test case management" [ref=e109]
            - img [ref=e111]
          - link "Test case templates" [ref=e113] [cursor=pointer]:
            - generic "Test case templates" [ref=e114]
            - img [ref=e116]
          - link "QA engineer training" [ref=e118] [cursor=pointer]:
            - generic "QA engineer training" [ref=e119]
            - img [ref=e121]
          - link "Programming" [ref=e123] [cursor=pointer]:
            - generic "Programming" [ref=e124]
            - img [ref=e126]
          - link "Test case writing" [ref=e128] [cursor=pointer]:
            - generic "Test case writing" [ref=e129]
            - img [ref=e131]
          - link "Software testing tutorials" [ref=e133] [cursor=pointer]:
            - generic "Software testing tutorials" [ref=e134]
            - img [ref=e136]
          - link "Website usability testing" [ref=e138] [cursor=pointer]:
            - generic "Website usability testing" [ref=e139]
            - img [ref=e141]
      - generic [ref=e143]:
        - heading "Brands" [level=2] [ref=e144]
        - list [ref=e146]:
          - listitem [ref=e147]:
            - link "(6) Polo" [ref=e148] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e149]: (6)
              - text: Polo
          - listitem [ref=e150]:
            - link "(5) H&M" [ref=e151] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e152]: (5)
              - text: H&M
          - listitem [ref=e153]:
            - link "(5) Madame" [ref=e154] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e155]: (5)
              - text: Madame
          - listitem [ref=e156]:
            - link "(3) Mast & Harbour" [ref=e157] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e158]: (3)
              - text: Mast & Harbour
          - listitem [ref=e159]:
            - link "(4) Babyhug" [ref=e160] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e161]: (4)
              - text: Babyhug
          - listitem [ref=e162]:
            - link "(3) Allen Solly Junior" [ref=e163] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e164]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e165]:
            - link "(3) Kookie Kids" [ref=e166] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e167]: (3)
              - text: Kookie Kids
          - listitem [ref=e168]:
            - link "(5) Biba" [ref=e169] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e170]: (5)
              - text: Biba
    - generic [ref=e171]:
      - generic [ref=e172]:
        - heading "Features Items" [level=2] [ref=e173]
        - generic [ref=e175]:
          - generic [ref=e176]:
            - generic [ref=e177]:
              - img "ecommerce website products" [ref=e178]
              - heading "Rs. 500" [level=2] [ref=e179]
              - paragraph [ref=e180]: Blue Top
              - generic [ref=e181] [cursor=pointer]:
                - generic [ref=e182]: 
                - text: Add to cart
            - generic [ref=e184]:
              - heading "Rs. 500" [level=2] [ref=e185]
              - paragraph [ref=e186]: Blue Top
              - generic [ref=e187] [cursor=pointer]:
                - generic [ref=e188]: 
                - text: Add to cart
          - list [ref=e190]:
            - listitem [ref=e191]:
              - link " View Product" [ref=e192] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e193]: 
                - text: View Product
        - generic [ref=e195]:
          - generic [ref=e196]:
            - generic [ref=e197]:
              - img "ecommerce website products" [ref=e198]
              - heading "Rs. 400" [level=2] [ref=e199]
              - paragraph [ref=e200]: Men Tshirt
              - generic [ref=e201] [cursor=pointer]:
                - generic [ref=e202]: 
                - text: Add to cart
            - generic [ref=e203]:
              - heading "Rs. 400" [level=2] [ref=e204]
              - paragraph [ref=e205]: Men Tshirt
              - generic [ref=e206] [cursor=pointer]:
                - generic [ref=e207]: 
                - text: Add to cart
          - list [ref=e209]:
            - listitem [ref=e210]:
              - link " View Product" [ref=e211] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e212]: 
                - text: View Product
        - generic [ref=e214]:
          - generic [ref=e215]:
            - generic [ref=e216]:
              - img "ecommerce website products" [ref=e217]
              - heading "Rs. 1000" [level=2] [ref=e218]
              - paragraph [ref=e219]: Sleeveless Dress
              - generic [ref=e220] [cursor=pointer]:
                - generic [ref=e221]: 
                - text: Add to cart
            - generic [ref=e222]:
              - heading "Rs. 1000" [level=2] [ref=e223]
              - paragraph [ref=e224]: Sleeveless Dress
              - generic [ref=e225] [cursor=pointer]:
                - generic [ref=e226]: 
                - text: Add to cart
          - list [ref=e228]:
            - listitem [ref=e229]:
              - link " View Product" [ref=e230] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e231]: 
                - text: View Product
        - generic [ref=e233]:
          - generic [ref=e234]:
            - generic [ref=e235]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e236]
              - paragraph [ref=e237]: Stylish Dress
              - generic [ref=e238] [cursor=pointer]:
                - generic [ref=e239]: 
                - text: Add to cart
            - generic [ref=e240]:
              - heading "Rs. 1500" [level=2] [ref=e241]
              - paragraph [ref=e242]: Stylish Dress
              - generic [ref=e243] [cursor=pointer]:
                - generic [ref=e244]: 
                - text: Add to cart
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link " View Product" [ref=e248] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e249]: 
                - text: View Product
        - generic [ref=e251]:
          - generic [ref=e252]:
            - generic [ref=e253]:
              - img "ecommerce website products" [ref=e254]
              - heading "Rs. 600" [level=2] [ref=e255]
              - paragraph [ref=e256]: Winter Top
              - generic [ref=e257] [cursor=pointer]:
                - generic [ref=e258]: 
                - text: Add to cart
            - generic [ref=e259]:
              - heading "Rs. 600" [level=2] [ref=e260]
              - paragraph [ref=e261]: Winter Top
              - generic [ref=e262] [cursor=pointer]:
                - generic [ref=e263]: 
                - text: Add to cart
          - list [ref=e265]:
            - listitem [ref=e266]:
              - link " View Product" [ref=e267] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e268]: 
                - text: View Product
        - generic [ref=e270]:
          - generic [ref=e271]:
            - generic [ref=e272]:
              - img "ecommerce website products" [ref=e273]
              - heading "Rs. 400" [level=2] [ref=e274]
              - paragraph [ref=e275]: Summer White Top
              - generic [ref=e276] [cursor=pointer]:
                - generic [ref=e277]: 
                - text: Add to cart
            - generic [ref=e278]:
              - heading "Rs. 400" [level=2] [ref=e279]
              - paragraph [ref=e280]: Summer White Top
              - generic [ref=e281] [cursor=pointer]:
                - generic [ref=e282]: 
                - text: Add to cart
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link " View Product" [ref=e286] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e287]: 
                - text: View Product
        - generic [ref=e289]:
          - generic [ref=e290]:
            - generic [ref=e291]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e292]
              - paragraph [ref=e293]: Madame Top For Women
              - generic [ref=e294] [cursor=pointer]:
                - generic [ref=e295]: 
                - text: Add to cart
            - generic [ref=e296]:
              - heading "Rs. 1000" [level=2] [ref=e297]
              - paragraph [ref=e298]: Madame Top For Women
              - generic [ref=e299] [cursor=pointer]:
                - generic [ref=e300]: 
                - text: Add to cart
          - list [ref=e302]:
            - listitem [ref=e303]:
              - link " View Product" [ref=e304] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e305]: 
                - text: View Product
        - generic [ref=e307]:
          - generic [ref=e308]:
            - generic [ref=e309]:
              - img "ecommerce website products" [ref=e310]
              - heading "Rs. 700" [level=2] [ref=e311]
              - paragraph [ref=e312]: Fancy Green Top
              - generic [ref=e313] [cursor=pointer]:
                - generic [ref=e314]: 
                - text: Add to cart
            - generic [ref=e315]:
              - heading "Rs. 700" [level=2] [ref=e316]
              - paragraph [ref=e317]: Fancy Green Top
              - generic [ref=e318] [cursor=pointer]:
                - generic [ref=e319]: 
                - text: Add to cart
          - list [ref=e321]:
            - listitem [ref=e322]:
              - link " View Product" [ref=e323] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e324]: 
                - text: View Product
        - generic [ref=e326]:
          - generic [ref=e327]:
            - generic [ref=e328]:
              - img "ecommerce website products" [ref=e329]
              - heading "Rs. 499" [level=2] [ref=e330]
              - paragraph [ref=e331]:
                - text: Sleeves Printed Top - White
                - link "Website development services" [ref=e332] [cursor=pointer]:
                  - img [ref=e334]
                  - text: Website development services
              - generic [ref=e336] [cursor=pointer]:
                - generic [ref=e337]: 
                - text: Add to cart
            - generic [ref=e338]:
              - heading "Rs. 499" [level=2] [ref=e339]
              - paragraph [ref=e340]: Sleeves Printed Top - White
              - generic [ref=e341] [cursor=pointer]:
                - generic [ref=e342]: 
                - text: Add to cart
          - list [ref=e344]:
            - listitem [ref=e345]:
              - link " View Product" [ref=e346] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e347]: 
                - text: View Product
        - generic [ref=e349]:
          - generic [ref=e350]:
            - generic [ref=e351]:
              - img "ecommerce website products" [ref=e352]
              - heading "Rs. 359" [level=2] [ref=e353]
              - paragraph [ref=e354]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e355] [cursor=pointer]:
                - generic [ref=e356]: 
                - text: Add to cart
            - generic [ref=e357]:
              - heading "Rs. 359" [level=2] [ref=e358]
              - paragraph [ref=e359]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e360] [cursor=pointer]:
                - generic [ref=e361]: 
                - text: Add to cart
          - list [ref=e363]:
            - listitem [ref=e364]:
              - link " View Product" [ref=e365] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e366]: 
                - text: View Product
        - generic [ref=e368]:
          - generic [ref=e369]:
            - generic [ref=e370]:
              - img "ecommerce website products" [ref=e371]
              - heading "Rs. 278" [level=2] [ref=e372]
              - paragraph [ref=e373]: Frozen Tops For Kids
              - generic [ref=e374] [cursor=pointer]:
                - generic [ref=e375]: 
                - text: Add to cart
            - generic [ref=e376]:
              - heading "Rs. 278" [level=2] [ref=e377]
              - paragraph [ref=e378]: Frozen Tops For Kids
              - generic [ref=e379] [cursor=pointer]:
                - generic [ref=e380]: 
                - text: Add to cart
          - list [ref=e382]:
            - listitem [ref=e383]:
              - link " View Product" [ref=e384] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e385]: 
                - text: View Product
        - generic [ref=e387]:
          - generic [ref=e388]:
            - generic [ref=e389]:
              - img "ecommerce website products" [ref=e390]
              - heading "Rs. 679" [level=2] [ref=e391]
              - paragraph [ref=e392]: Full Sleeves Top Cherry - Pink
              - generic [ref=e393] [cursor=pointer]:
                - generic [ref=e394]: 
                - text: Add to cart
            - generic [ref=e395]:
              - heading "Rs. 679" [level=2] [ref=e396]
              - paragraph [ref=e397]: Full Sleeves Top Cherry - Pink
              - generic [ref=e398] [cursor=pointer]:
                - generic [ref=e399]: 
                - text: Add to cart
          - list [ref=e401]:
            - listitem [ref=e402]:
              - link " View Product" [ref=e403] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e404]: 
                - text: View Product
        - generic [ref=e406]:
          - generic [ref=e407]:
            - generic [ref=e408]:
              - img "ecommerce website products"
              - heading "Rs. 315" [level=2] [ref=e409]
              - paragraph [ref=e410]:
                - text: Printed Off Shoulder Top - White
                - link "QA automation training" [ref=e411] [cursor=pointer]:
                  - img [ref=e413]
                  - text: QA automation training
              - generic [ref=e415] [cursor=pointer]:
                - generic [ref=e416]: 
                - text: Add to cart
            - generic [ref=e417]:
              - heading "Rs. 315" [level=2] [ref=e418]
              - paragraph [ref=e419]: Printed Off Shoulder Top - White
              - generic [ref=e420] [cursor=pointer]:
                - generic [ref=e421]: 
                - text: Add to cart
          - list [ref=e423]:
            - listitem [ref=e424]:
              - link " View Product" [ref=e425] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e426]: 
                - text: View Product
        - generic [ref=e428]:
          - generic [ref=e429]:
            - generic [ref=e430]:
              - img "ecommerce website products" [ref=e431]
              - heading "Rs. 478" [level=2] [ref=e432]
              - paragraph [ref=e433]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e434] [cursor=pointer]:
                - generic [ref=e435]: 
                - text: Add to cart
            - generic [ref=e436]:
              - heading "Rs. 478" [level=2] [ref=e437]
              - paragraph [ref=e438]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e439] [cursor=pointer]:
                - generic [ref=e440]: 
                - text: Add to cart
          - list [ref=e442]:
            - listitem [ref=e443]:
              - link " View Product" [ref=e444] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e445]: 
                - text: View Product
        - generic [ref=e447]:
          - generic [ref=e448]:
            - generic [ref=e449]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e450]
              - paragraph [ref=e451]: Little Girls Mr. Panda Shirt
              - generic [ref=e452] [cursor=pointer]:
                - generic [ref=e453]: 
                - text: Add to cart
            - generic [ref=e454]:
              - heading "Rs. 1200" [level=2] [ref=e455]
              - paragraph [ref=e456]: Little Girls Mr. Panda Shirt
              - generic [ref=e457] [cursor=pointer]:
                - generic [ref=e458]: 
                - text: Add to cart
          - list [ref=e460]:
            - listitem [ref=e461]:
              - link " View Product" [ref=e462] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e463]: 
                - text: View Product
        - generic [ref=e465]:
          - generic [ref=e466]:
            - generic [ref=e467]:
              - img "ecommerce website products" [ref=e468]
              - heading "Rs. 1050" [level=2] [ref=e469]
              - paragraph [ref=e470]:
                - text: Sleeveless Unicorn Patch Gown - Pink
                - link "API testing services" [ref=e471] [cursor=pointer]:
                  - img [ref=e473]
                  - text: API testing services
              - generic [ref=e475] [cursor=pointer]:
                - generic [ref=e476]: 
                - text: Add to cart
            - generic [ref=e477]:
              - heading "Rs. 1050" [level=2] [ref=e478]
              - paragraph [ref=e479]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e480] [cursor=pointer]:
                - generic [ref=e481]: 
                - text: Add to cart
          - list [ref=e483]:
            - listitem [ref=e484]:
              - link " View Product" [ref=e485] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e486]: 
                - text: View Product
        - generic [ref=e488]:
          - generic [ref=e489]:
            - generic [ref=e490]:
              - img "ecommerce website products" [ref=e491]
              - heading "Rs. 1190" [level=2] [ref=e492]
              - paragraph [ref=e493]: Cotton Mull Embroidered Dress
              - generic [ref=e494] [cursor=pointer]:
                - generic [ref=e495]: 
                - text: Add to cart
            - generic [ref=e496]:
              - heading "Rs. 1190" [level=2] [ref=e497]
              - paragraph [ref=e498]: Cotton Mull Embroidered Dress
              - generic [ref=e499] [cursor=pointer]:
                - generic [ref=e500]: 
                - text: Add to cart
          - list [ref=e502]:
            - listitem [ref=e503]:
              - link " View Product" [ref=e504] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e505]: 
                - text: View Product
        - generic [ref=e507]:
          - generic [ref=e508]:
            - generic [ref=e509]:
              - img "ecommerce website products" [ref=e510]
              - heading "Rs. 1530" [level=2] [ref=e511]
              - paragraph [ref=e512]: Blue Cotton Indie Mickey Dress
              - generic [ref=e513] [cursor=pointer]:
                - generic [ref=e514]: 
                - text: Add to cart
            - generic [ref=e515]:
              - heading "Rs. 1530" [level=2] [ref=e516]
              - paragraph [ref=e517]: Blue Cotton Indie Mickey Dress
              - generic [ref=e518] [cursor=pointer]:
                - generic [ref=e519]: 
                - text: Add to cart
          - list [ref=e521]:
            - listitem [ref=e522]:
              - link " View Product" [ref=e523] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e524]: 
                - text: View Product
        - generic [ref=e526]:
          - generic [ref=e527]:
            - generic [ref=e528]:
              - img "ecommerce website products" [ref=e529]
              - heading "Rs. 1600" [level=2] [ref=e530]
              - paragraph [ref=e531]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e532] [cursor=pointer]:
                - generic [ref=e533]: 
                - text: Add to cart
            - generic [ref=e534]:
              - heading "Rs. 1600" [level=2] [ref=e535]
              - paragraph [ref=e536]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e537] [cursor=pointer]:
                - generic [ref=e538]: 
                - text: Add to cart
          - list [ref=e540]:
            - listitem [ref=e541]:
              - link " View Product" [ref=e542] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e543]: 
                - text: View Product
        - generic [ref=e545]:
          - generic [ref=e546]:
            - generic [ref=e547]:
              - img "ecommerce website products" [ref=e548]
              - heading "Rs. 1100" [level=2] [ref=e549]
              - paragraph [ref=e550]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e551] [cursor=pointer]:
                - generic [ref=e552]: 
                - text: Add to cart
            - generic [ref=e553]:
              - heading "Rs. 1100" [level=2] [ref=e554]
              - paragraph [ref=e555]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e556] [cursor=pointer]:
                - generic [ref=e557]: 
                - text: Add to cart
          - list [ref=e559]:
            - listitem [ref=e560]:
              - link " View Product" [ref=e561] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e562]: 
                - text: View Product
        - generic [ref=e564]:
          - generic [ref=e565]:
            - generic [ref=e566]:
              - img "ecommerce website products" [ref=e567]
              - heading "Rs. 849" [level=2] [ref=e568]
              - paragraph [ref=e569]:
                - text: Colour Blocked Shirt – Sky Blue
                - link "Software testing certifications" [ref=e570] [cursor=pointer]:
                  - img [ref=e572]
                  - text: Software testing certifications
              - generic [ref=e574] [cursor=pointer]:
                - generic [ref=e575]: 
                - text: Add to cart
            - generic [ref=e576]:
              - heading "Rs. 849" [level=2] [ref=e577]
              - paragraph [ref=e578]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e579] [cursor=pointer]:
                - generic [ref=e580]: 
                - text: Add to cart
          - list [ref=e582]:
            - listitem [ref=e583]:
              - link " View Product" [ref=e584] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e585]: 
                - text: View Product
        - generic [ref=e587]:
          - generic [ref=e588]:
            - generic [ref=e589]:
              - img "ecommerce website products" [ref=e590]
              - heading "Rs. 1299" [level=2] [ref=e591]
              - paragraph [ref=e592]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e593] [cursor=pointer]:
                - generic [ref=e594]: 
                - text: Add to cart
            - generic [ref=e595]:
              - heading "Rs. 1299" [level=2] [ref=e596]
              - paragraph [ref=e597]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e598] [cursor=pointer]:
                - generic [ref=e599]: 
                - text: Add to cart
          - list [ref=e601]:
            - listitem [ref=e602]:
              - link " View Product" [ref=e603] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e604]: 
                - text: View Product
        - generic [ref=e606]:
          - generic [ref=e607]:
            - generic [ref=e608]:
              - img "ecommerce website products" [ref=e609]
              - heading "Rs. 1000" [level=2] [ref=e610]
              - paragraph [ref=e611]: Green Side Placket Detail T-Shirt
              - generic [ref=e612] [cursor=pointer]:
                - generic [ref=e613]: 
                - text: Add to cart
            - generic [ref=e614]:
              - heading "Rs. 1000" [level=2] [ref=e615]
              - paragraph [ref=e616]: Green Side Placket Detail T-Shirt
              - generic [ref=e617] [cursor=pointer]:
                - generic [ref=e618]: 
                - text: Add to cart
          - list [ref=e620]:
            - listitem [ref=e621]:
              - link " View Product" [ref=e622] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e623]: 
                - text: View Product
        - generic [ref=e625]:
          - generic [ref=e626]:
            - generic [ref=e627]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e628]
              - paragraph [ref=e629]: Premium Polo T-Shirts
              - generic [ref=e630] [cursor=pointer]:
                - generic [ref=e631]: 
                - text: Add to cart
            - generic [ref=e632]:
              - heading "Rs. 1500" [level=2] [ref=e633]
              - paragraph [ref=e634]: Premium Polo T-Shirts
              - generic [ref=e635] [cursor=pointer]:
                - generic [ref=e636]: 
                - text: Add to cart
          - list [ref=e638]:
            - listitem [ref=e639]:
              - link " View Product" [ref=e640] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e641]: 
                - text: View Product
        - generic [ref=e643]:
          - generic [ref=e644]:
            - generic [ref=e645]:
              - img "ecommerce website products" [ref=e646]
              - heading "Rs. 850" [level=2] [ref=e647]
              - paragraph [ref=e648]: Pure Cotton Neon Green Tshirt
              - generic [ref=e649] [cursor=pointer]:
                - generic [ref=e650]: 
                - text: Add to cart
            - generic [ref=e651]:
              - heading "Rs. 850" [level=2] [ref=e652]
              - paragraph [ref=e653]: Pure Cotton Neon Green Tshirt
              - generic [ref=e654] [cursor=pointer]:
                - generic [ref=e655]: 
                - text: Add to cart
          - list [ref=e657]:
            - listitem [ref=e658]:
              - link " View Product" [ref=e659] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e660]: 
                - text: View Product
        - generic [ref=e662]:
          - generic [ref=e663]:
            - generic [ref=e664]:
              - img "ecommerce website products" [ref=e665]
              - heading "Rs. 799" [level=2] [ref=e666]
              - paragraph [ref=e667]: Soft Stretch Jeans
              - generic [ref=e668] [cursor=pointer]:
                - generic [ref=e669]: 
                - text: Add to cart
            - generic [ref=e670]:
              - heading "Rs. 799" [level=2] [ref=e671]
              - paragraph [ref=e672]: Soft Stretch Jeans
              - generic [ref=e673] [cursor=pointer]:
                - generic [ref=e674]: 
                - text: Add to cart
          - list [ref=e676]:
            - listitem [ref=e677]:
              - link " View Product" [ref=e678] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e679]: 
                - text: View Product
        - generic [ref=e681]:
          - generic [ref=e682]:
            - generic [ref=e683]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e684]
              - paragraph [ref=e685]: Regular Fit Straight Jeans
              - generic [ref=e686] [cursor=pointer]:
                - generic [ref=e687]: 
                - text: Add to cart
            - generic [ref=e688]:
              - heading "Rs. 1200" [level=2] [ref=e689]
              - paragraph [ref=e690]: Regular Fit Straight Jeans
              - generic [ref=e691] [cursor=pointer]:
                - generic [ref=e692]: 
                - text: Add to cart
          - list [ref=e694]:
            - listitem [ref=e695]:
              - link " View Product" [ref=e696] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e697]: 
                - text: View Product
        - generic [ref=e699]:
          - generic [ref=e700]:
            - generic [ref=e701]:
              - img "ecommerce website products" [ref=e702]
              - heading "Rs. 1400" [level=2] [ref=e703]
              - paragraph [ref=e704]: Grunt Blue Slim Fit Jeans
              - generic [ref=e705] [cursor=pointer]:
                - generic [ref=e706]: 
                - text: Add to cart
            - generic [ref=e707]:
              - heading "Rs. 1400" [level=2] [ref=e708]
              - paragraph [ref=e709]: Grunt Blue Slim Fit Jeans
              - generic [ref=e710] [cursor=pointer]:
                - generic [ref=e711]: 
                - text: Add to cart
          - list [ref=e713]:
            - listitem [ref=e714]:
              - link " View Product" [ref=e715] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e716]: 
                - text: View Product
        - generic [ref=e718]:
          - generic [ref=e719]:
            - generic [ref=e720]:
              - img "ecommerce website products" [ref=e721]
              - heading "Rs. 2300" [level=2] [ref=e722]
              - paragraph [ref=e723]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e724] [cursor=pointer]:
                - generic [ref=e725]: 
                - text: Add to cart
            - generic [ref=e726]:
              - heading "Rs. 2300" [level=2] [ref=e727]
              - paragraph [ref=e728]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e729] [cursor=pointer]:
                - generic [ref=e730]: 
                - text: Add to cart
          - list [ref=e732]:
            - listitem [ref=e733]:
              - link " View Product" [ref=e734] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e735]: 
                - text: View Product
        - generic [ref=e737]:
          - generic [ref=e738]:
            - generic [ref=e739]:
              - img "ecommerce website products" [ref=e740]
              - heading "Rs. 3000" [level=2] [ref=e741]
              - paragraph [ref=e742]: Cotton Silk Hand Block Print Saree
              - generic [ref=e743] [cursor=pointer]:
                - generic [ref=e744]: 
                - text: Add to cart
            - generic [ref=e745]:
              - heading "Rs. 3000" [level=2] [ref=e746]
              - paragraph [ref=e747]: Cotton Silk Hand Block Print Saree
              - generic [ref=e748] [cursor=pointer]:
                - generic [ref=e749]: 
                - text: Add to cart
          - list [ref=e751]:
            - listitem [ref=e752]:
              - link " View Product" [ref=e753] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e754]: 
                - text: View Product
        - generic [ref=e756]:
          - generic [ref=e757]:
            - generic [ref=e758]:
              - img "ecommerce website products" [ref=e759]
              - heading "Rs. 3500" [level=2] [ref=e760]
              - paragraph [ref=e761]: Rust Red Linen Saree
              - generic [ref=e762] [cursor=pointer]:
                - generic [ref=e763]: 
                - text: Add to cart
            - generic [ref=e764]:
              - heading "Rs. 3500" [level=2] [ref=e765]
              - paragraph [ref=e766]: Rust Red Linen Saree
              - generic [ref=e767] [cursor=pointer]:
                - generic [ref=e768]: 
                - text: Add to cart
          - list [ref=e770]:
            - listitem [ref=e771]:
              - link " View Product" [ref=e772] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e773]: 
                - text: View Product
        - generic [ref=e775]:
          - generic [ref=e776]:
            - generic [ref=e777]:
              - img "ecommerce website products" [ref=e778]
              - heading "Rs. 5000" [level=2] [ref=e779]
              - paragraph [ref=e780]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e781] [cursor=pointer]:
                - generic [ref=e782]: 
                - text: Add to cart
            - generic [ref=e783]:
              - heading "Rs. 5000" [level=2] [ref=e784]
              - paragraph [ref=e785]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e786] [cursor=pointer]:
                - generic [ref=e787]: 
                - text: Add to cart
          - list [ref=e789]:
            - listitem [ref=e790]:
              - link " View Product" [ref=e791] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e792]: 
                - text: View Product
        - generic [ref=e794]:
          - generic [ref=e795]:
            - generic [ref=e796]:
              - img "ecommerce website products" [ref=e797]
              - heading "Rs. 1400" [level=2] [ref=e798]
              - paragraph [ref=e799]: Lace Top For Women
              - generic [ref=e800] [cursor=pointer]:
                - generic [ref=e801]: 
                - text: Add to cart
            - generic [ref=e802]:
              - heading "Rs. 1400" [level=2] [ref=e803]
              - paragraph [ref=e804]: Lace Top For Women
              - generic [ref=e805] [cursor=pointer]:
                - generic [ref=e806]: 
                - text: Add to cart
          - list [ref=e808]:
            - listitem [ref=e809]:
              - link " View Product" [ref=e810] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e811]: 
                - text: View Product
        - generic [ref=e813]:
          - generic [ref=e814]:
            - generic [ref=e815]:
              - img "ecommerce website products" [ref=e816]
              - heading "Rs. 1389" [level=2] [ref=e817]
              - paragraph [ref=e818]:
                - text: GRAPHIC DESIGN MEN
                - link "T SHIRT" [ref=e819] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e820]
                  - text: T SHIRT
                - text: "- BLUE"
              - generic [ref=e822] [cursor=pointer]:
                - generic [ref=e823]: 
                - text: Add to cart
            - generic [ref=e824]:
              - heading "Rs. 1389" [level=2] [ref=e825]
              - paragraph [ref=e826]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e827] [cursor=pointer]:
                - generic [ref=e828]: 
                - text: Add to cart
          - list [ref=e830]:
            - listitem [ref=e831]:
              - link " View Product" [ref=e832] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e833]: 
                - text: View Product
      - generic [ref=e834]:
        - heading "recommended items" [level=2] [ref=e835]
        - generic [ref=e836]:
          - generic [ref=e837]:
            - text:   
            - generic:
              - generic [ref=e841]:
                - img "ecommerce website products"
                - heading "Rs. 1500" [level=2] [ref=e842]
                - paragraph [ref=e843]: Stylish Dress
                - generic [ref=e844] [cursor=pointer]:
                  - generic [ref=e845]: 
                  - text: Add to cart
              - generic [ref=e849]:
                - img "ecommerce website products" [ref=e850]
                - heading "Rs. 600" [level=2] [ref=e851]
                - paragraph [ref=e852]: Winter Top
                - generic [ref=e853] [cursor=pointer]:
                  - generic [ref=e854]: 
                  - text: Add to cart
              - generic [ref=e858]:
                - img "ecommerce website products" [ref=e859]
                - heading "Rs. 400" [level=2] [ref=e860]
                - paragraph [ref=e861]: Summer White Top
                - generic [ref=e862] [cursor=pointer]:
                  - generic [ref=e863]: 
                  - text: Add to cart
          - link "" [ref=e864] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e865]: 
          - link "" [ref=e866] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e867]: 
  - insertion [ref=e869]
  - contentinfo [ref=e871]:
    - generic [ref=e876]:
      - heading "Subscription" [level=2] [ref=e877]
      - generic [ref=e878]:
        - textbox "Your email address" [ref=e879]
        - button "" [ref=e880] [cursor=pointer]:
          - generic [ref=e881]: 
        - paragraph [ref=e882]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e886]: Copyright © 2021 All rights reserved
  - generic [ref=e887]:
    - generic [ref=e888] [cursor=pointer]:
      - img [ref=e890]
      - link "Go to shopping options for Software testing tutorials" [ref=e892]: Software testing tutorials
    - button "Close shopping anchor" [ref=e893]
  - text: 
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import { LoginPage } from '../../pageObjects/LoginPage';
  3  | import { signupData } from '../testdata/SigupData';
  4  | import {DashboardPage} from '../../pageObjects/DashboardPage';
  5  | import { CartPage } from '../../pageObjects/CartPage';
  6  | import { CheckOutPage } from '../../pageObjects/CheckOutPage';
  7  | import { PlaceOrderpage } from '../../pageObjects/PlaceOrderPage';
  8  | import { cardData } from '../testdata/CardData';
  9  | import { OrderPlacedPage } from '../../pageObjects/OrderPlacedPage';
  10 | import { cardDataex } from '../testdata/CardExData'
  11 | 
  12 | const normalizeText = (value: string | null | undefined): string =>
  13 |     value?.replace(/\s+/g, ' ').trim() ?? '';
  14 | 
  15 | 
  16 | 
  17 | test.describe('Cart Product Added', () => {
  18 |     test.beforeEach(async ({ page })=>{
  19 |         console.log("CardData is"+cardDataex.validCardData);
  20 |     const validUser = signupData.validUser;
  21 |         await page.goto('https://automationexercise.com/login');
  22 |         const loginPage = new LoginPage(page);
  23 |         const dashboardPage = new DashboardPage(page);
  24 |         const isLoginTextVisible = await loginPage.verifyLoginPage();
  25 |         test.expect(isLoginTextVisible).toBeTruthy();
  26 |         await loginPage.fillLoginEmail(validUser.email);
  27 |         await loginPage.fillLoginPassword(validUser.password);
  28 |         await loginPage.clickLoginButton();
  29 |         const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
  30 |         test.expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
  31 |     })
  32 | 
  33 |     test('Verify Cart Product Added', async ({ page }) => {
  34 |         const validCarddata=cardData.validCartData;
  35 |         const dashboardPage = new DashboardPage(page);
  36 |          const checkOutPage = new CheckOutPage(page);
  37 |          const orderPlacedPage=new OrderPlacedPage(page);
  38 |          const placeOrder=new PlaceOrderpage(page);
  39 |         const productNames =await dashboardPage.getAllProductNames();
  40 |         console.log('Product Names:', productNames);
  41 |         await dashboardPage.clickonCartButtonByProductName('Stylish Dress');
  42 |         await page.waitForTimeout(2000);
  43 |         const cartModalText = await dashboardPage.getCartAddedModalText();
> 44 |         test.expect(cartModalText).toBeTruthy();
     |                                    ^ Error: expect(received).toBeTruthy()
  45 |         await dashboardPage.clickOnCartAddedModalContinueButton();
  46 |         await dashboardPage.clickOnCartPageLink();
  47 |         const cartPage = new CartPage(page);
  48 |         await cartPage.verifyCartPageHeader();
  49 |         const tableElements = await cartPage.getTableElements();
  50 |         console.log('Table Elements:', tableElements);
  51 |         test.expect(tableElements).toContain('Stylish Dress');
  52 |         await cartPage.clickOnCheckoutButton();
  53 |         await page.waitForTimeout(2000);
  54 |         const isCheckoutPageVisible = await checkOutPage.verifyCheckoutPageHeader();
  55 |         test.expect(isCheckoutPageVisible).toBeTruthy();
  56 |         const billingDetails = await checkOutPage.getBillingDetails();
  57 |         console.log('Billing Details:', billingDetails);
  58 |         const firstLastName = await checkOutPage.getFirstLastName();
  59 |         console.log('First Last Name:', firstLastName);
  60 |         test.expect(normalizeText(firstLastName)).toBe(signupData.validUser.title+'. ' +signupData.validUser.firstName+' '+signupData.validUser.lastName); 
  61 |         const address1Address2 = await checkOutPage.getAddress1Address2();
  62 |         console.log('Address1 Address2:', address1Address2);
  63 |         test.expect(normalizeText(address1Address2)).toBe(normalizeText(signupData.validUser.address));
  64 |             const cityStateZipcode = await checkOutPage.getCityStateZipcode();
  65 |             console.log('City State Zipcode:', cityStateZipcode);
  66 |             const normalizedCityStateZip = normalizeText(cityStateZipcode);
  67 |             test.expect(normalizedCityStateZip).toBe(signupData.validUser.city + ' ' + signupData.validUser.state + ' ' + signupData.validUser.zip);
  68 |             const mobileNumber = await checkOutPage.getMobileNumber();
  69 |             test.expect(normalizeText(mobileNumber)).toBe(signupData.validUser.MobileNumber);
  70 |             const checkoutElements = await checkOutPage.getAllTableElements();
  71 |             console.log('Checkout Elements:', checkoutElements);
  72 |             test.expect(checkoutElements).toEqual(tableElements);
  73 |             await checkOutPage.clickOnPlaceOrder();
  74 |             const paymentHeader=await placeOrder.verifyPaymentHeader();
  75 |             test.expect(paymentHeader).toEqual("Payment");
  76 |             await placeOrder.fillCardName(validCarddata.CardName);
  77 |             await placeOrder.fillCardNumber(validCarddata.CardNumber);
  78 |             await placeOrder.fillCVC(validCarddata.CVC);
  79 |             await placeOrder.fillCardMonth(validCarddata.ExpMonth);
  80 |             await placeOrder.fillCardYear(validCarddata.ExpYear);
  81 |             await placeOrder.clickOnPayConfirmButton();
  82 |             await page.waitForTimeout(2000);
  83 |             await orderPlacedPage.verifyOrderPlacedHeaderVisible();
  84 |             await orderPlacedPage.clickonContinueButton();
  85 |             await page.waitForTimeout(2000);
  86 |             await dashboardPage.verifyHomePageLinkOrangeColor();
  87 |             await dashboardPage.clickOnCartPageLink();
  88 |             await cartPage.verifyCartPageHeader();
  89 |             await cartPage.verifyEmptyCartText();
  90 | 
  91 |         
  92 |     });
  93 | });
  94 | 
```