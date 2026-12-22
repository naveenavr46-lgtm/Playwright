import{test,expect} from "@playwright/test"



//curd ==>Read
test('get all',async({request})=>{

    const response = await request.get("https://fakestoreapi.com/products")

    console.log(response)
    console.log(response.status()) //reflected the status code

    const body =await response.json() //response bodey

    console.log(body)

    console.log(response.headers())//its give the addictional informaction about API

    console.log(response.ok()) //ok methord calls Bollen value wheathe status code between 200 to 299
    console.log(response.statusText())
    console.log(response.headersArray())
    console.log(body[0].id)



    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()
    expect(body.length).toBe(20)//verify the jason of Array  //leanght used to find the lenght Array
    expect(body.length).toBeGreaterThan(10)
    expect(body.length).toBeDefined()
    expect(body[1].title).toContain('Slim Fit T-Shirts')

})

//tocontain()== verify the only stringdata

//tocontaintext== to verify the elements visible text
// <p>Helllo</p>

test('get Single Product',async({request})=>{
   const Responses =  await request.get("https://fakestoreapi.com/products/1")

   console.log(Responses.status()) //200

   expect(Responses.status()).toBe(200)
   expect(Responses.ok()).toBeTruthy()

   const Body = await Responses.json()
   console.log(Body)

   expect(Body.id).toBe(1)
   //expect(Body.length).toBe(1)//=== only one product cannot check used array formact
   expect(Body.title).toContain('Fits 15 Laptop')
})

test('set limit 5 to get all 5 Product',async({request})=>
{

    const response = await request.get("https://fakestoreapi.com/products?limit=5")

    const body = await response.json()

    expect(response.ok()).toBeTruthy()
    expect(response.status()).toBe(200)

    expect(body[3].id).toBe(4)
    const X =expect(body[3].price.toString()).toContain('15')
    console.log(body)
})

test('Create new Record useing Post',async({request})=>{ //Post used to update new object in API
    
    const Responses = await request.post("https://fakestoreapi.com/products",{
        data:
        {
            "title": "Bata",
            "Price": 3200,
            "description": "Wear to competable smooth and fine finished",
            "category" : "Men's Product",
            "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
            "rating": {
            "rate": 4.7,
            "count": 500
            }
        }
    })

    console.log(Responses.status()) //201 new record created

    const Body = await Responses.json()
    console.log(Body)

    expect(Responses.status()).toBe(201)
    expect(Body.id).toBe(21)
})

test('Modify or update the Record using Put',async({request})=>{ // put using to update alredy data
    
    const Responses = await request.put("https://fakestoreapi.com/products/9",{
        data:
        {
            "title": "NikeShow ",
             "price": 74,

        }
    })

    console.log(Responses.status())

    expect(Responses.status()).toBe(200)

    const Body = await Responses.json()
    console.log(Body)

    expect(Body.price).toBe(74)
})


test('Remove the Record using Delete',async({request})=>{
   const response = await request.delete("https://fakestoreapi.com/products/16")

    const Body = await response.json()
    console.log(Body)
    
    expect(response.status()).toBe(200)
    expect(Body.lenght).toBeEmpty()
})  