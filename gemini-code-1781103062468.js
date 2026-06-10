export default {
  async fetch(request, env, ctx) {
    // mathpro.chickenkiller.com に来たアクセスを、そのまま f5.si に飛ばす命令
    return Response.redirect("https://kenji123.f5.si/", 301);
  },
};