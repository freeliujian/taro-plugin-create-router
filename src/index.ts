import { IPluginContext } from "@tarojs/service";
const path = require("path");

export default (ctx: IPluginContext) => {
  ctx.onBuildStart(() => {
    console.log("编译开始！");
    const getConfig = async () => {
      console.log("开始生成路由函数...");
      const appConfigPath = ctx.helper.resolveMainFilePath(
        path.resolve(ctx.paths.sourcePath, "./app.config")
      );
      const appConfig = ctx.helper.readConfig(appConfigPath);
      let pagePath = [...appConfig.pages.map((page) => `/${page}`)];
      if (appConfig.subPackages) {
        appConfig.subPackages.forEach((pkg: any) => {
          pkg.pages.forEach((packagePage) => {
            pagePath.push(`/${pkg.root}${packagePage}`);
          });
        });
      }
      ctx.helper.fs.writeFile(
        ctx.paths.sourcePath + "/utils/toRouterPage.ts",
        generateToRouterMethods(pagePath),
        function (err) {
          console.log(`生成--路由函数（${pagePath.length}个）`);
          if (err) {
            throw err;
          }
        }
      );
    };
    getConfig();
  });
};

function generateToRouterMethods(pagePath) {
  const staticStr = `import { navigateType, ToRouterType } from "./router";\n`;

  const toRouterMethodsStr = pagePath
    .map((item) => {
      const routerSplit = item
        .split("/")
        .map(
          (routerSplitItem) =>
            routerSplitItem.charAt(0).toUpperCase() + routerSplitItem.slice(1)
        );
      let methodName = "";
      if (routerSplit.length > 4) {
        methodName = routerSplit[1] + routerSplit[3];
      } else {
        methodName = routerSplit[2];
      }
      return `
export const to${
        methodName.charAt(0).toUpperCase() + methodName.slice(1)
      }Page = <P>(option?: ToRouterType<P>) => {
  navigateType("${item}", option);
};
`;
    })
    .join("\n");

  return staticStr + toRouterMethodsStr;
}
