# 最终入口独立复验通过

总入口已显示“第二轮复验通过”，提供“本轮验收记录（22/22）”链接，目标为已读回的Google验收台账gid1772026117。原角色与步骤目录顺序逐项保持。1440、390和320 px的状态、链接、控件及图像布局已实际复验并目视核对，页面错误0。[完整读回](report.json) · [导航实跑](independent-entry/entry-checks.json)

最终入口源码为43bbb999297c6c7f1842e46353eb98b41fe9f2fd，归档SHA-256为3f16cf7374199c97aecab7f42bf866a5b0ca35e477ece36f9e3e1fe4c4201057，共372文件。相对已通过业务两轮的c3d332e／877042ce，仅journeys/index.html和对应journeys/manifest.json改变，其余370文件逐一相同。运行前后归档与7项HTTP指纹一致。[冻结](freeze.json) · [具体差异](delta.json) · [运行前](integrity-before.json) · [运行后](integrity-after.json)

入口首轮明确交付后，独立解包服务8983使用新Chrome上下文重新实跑17角色、129步、18交接及47条H5路由。完整catalog与上一个业务归档深比较一致，桌面与手机的角色/步骤切换、前后翻页和跨角色交接通过。历史9b91验收记录和操作说明仍可到达。[首轮门禁](first-round-gate/gate.json) · [独立运行器](final-entry-independent.mjs)

[1440 px](independent-entry/entry-desktop.png) · [390 px](independent-entry/entry-mobile-390.png) · [320 px](independent-entry/entry-mobile-320.png)

业务22项的两轮结论归属c3d332e／877042ce。此处只复验入口与清单差异，按逐文件相同关系衔接该业务结论。[业务22项报告](../candidates/candidate-2/round-2/README.md)

适配入口运行器时发生一次相对路径错误及一次旧介绍文字定位超时，原输出与修正记录已保留。修正后同一最终归档完整实跑退出0。Google台账已通过连接器核对22项值、格式与链接，原生表格目视检查因工具超时待完成。正式真钱包验收继续等待工程依赖。[运行器历史](runner-attempts.json)
