from sanic import Sanic, html, redirect

app = Sanic("newapp")

app.static("/public", "public", name="public")
app.static("/view", "view", name="view")


@app.get("/")
def index(req):
    return html(open("index.html").read())


@app.get("/homepage")
def home(req):
    return redirect("/")


@app.get("/app")
def app_view(req):
    return redirect("/view/app.html")
