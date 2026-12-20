# 路径积分与拓扑量子场论简介

*A Brief Introduction to Path Integrals and Topological Quantum Field Theory*

*作者：pleut 未来道具研究所*

## 第一章 路径积分简介

### 1.1 经典力学中的最小作用量原理

我们先回顾一下经典力学中的最小作用量原理：一个经典系统的真实轨迹，是使作用量取*驻值*的那一条；所谓驻值，是指在固定两个端点与两端时刻的前提下，作用量的一阶变分为零。

我们以弹簧振子为例来具体说明一下。

![弹簧振子的时间演化（纵轴为时间）](assets/posts/harmonic-oscillator.svg)

*图：弹簧振子的时间演化（纵轴为时间）*

弹簧振子的拉格朗日量是动能减势能，

$$L=T-V=\frac{1}{2}m\left(\dot x^2-\omega^2 x^2\right).$$

把它对时间积分，就得到作用量

$$S[x]=\int_{t_1}^{t_2}L(x,\dot x)\,dt=\int_{t_1}^{t_2}\frac{1}{2}m\left(\dot x^2-\omega^2 x^2\right)dt.$$

作用量原理要求真实路径使 $S$ 取驻值，且变分时两个端点保持不动：

$$\delta S=0,\qquad \delta x(t_1)=\delta x(t_2)=0.$$

变分，得

$$\ddot x+\omega^2x=0.$$

这就是一维谐振子的运动方程，也正是此情形下的欧拉–拉格朗日方程。

给定两端点 $x(t_1)=x_1$、$x(t_2)=x_2$，并记 $T=t_2-t_1$，则过这两点的经典路径为

$$x(t)=\frac{x_1\sin[\omega(T-t+t_1)]+x_2\sin[\omega(t-t_1)]}{\sin(\omega T)},$$

积分，得经典路径的作用量

$$S_{\mathrm{cl}}=\frac{m\omega}{2\sin(\omega T)}\left[(x_1^2+x_2^2)\cos(\omega T)-2x_1x_2\right].$$

因此，对于一个弹簧振子，从作用量原理出发，变分得到欧拉–拉格朗日方程，再积分即得简谐振动解：

$$\ddot x+\omega^2x=0,\qquad x(t)=A\cos\omega t+B\sin\omega t.$$

### 1.2 路径积分给出量子力学

经典力学里，粒子在 $t$ 时刻的位置由轨迹 $x=x(t)\in\mathbb{R}^n$ 完全确定：给定初条件，未来的一切都被决定。量子力学不是这样。它的态空间是一个复线性空间（Hilbert 空间）$\mathcal{H}$，系统的状态处于表象本征态的叠加态。

例如我们取位置表象下的一组基。对每个位置 $x\in\mathbb{R}^n$，有位置算符 $\hat x$ 的本征态 $|x\rangle$：

$$\hat x|x\rangle=x|x\rangle,\qquad \langle x|x'\rangle=\delta(x-x').$$

它们满足完备性关系 $\int dx\,|x\rangle\langle x|=\hat I$，因此任何态都能展开为

$$|\phi\rangle=\int_{\mathbb{R}^n}dx\,\psi(x)\,|x\rangle,\qquad \psi(x)=\langle x|\phi\rangle.$$

这里的 $\psi(x)$ 就是位置表象下的波函数：其模方的物理意义就是概率密度。[^1]

[^1]: 要说明的是，$|x\rangle$ 并不属于 $\mathcal{H}=L^2(\mathbb{R}^n)$，不是一个物理上可以实现的态，因为它不可归一；它构成的是 $\mathcal{H}$ 的一组“广义基”。

我们已经知道了量子力学中的粒子处于所谓的叠加态。那么我们自然就要问粒子应该如何按照时间进行演化？如果一个粒子处于叠加态，它应该走哪一条路径进行演化？路径积分的回答是：粒子走所有的路径。

例如，我们考虑一个在 $t_1$ 时刻处于位置本征态 $|x_1\rangle$ 的粒子（尽管物理上粒子不可能具有完全确定的本征态）。首先问它在 $t_2$ 时刻是否有可能出现在 $x_2$ 处，显然从 $x_1$ 到 $x_2$ 有无数条路径可以，例如下图路径 $1,2,3,4,\dots$ 中的任何一条。

![固定端点 (x1,t1) 与 (x2,t2)，对所有可能路径求和（纵轴为时间）](assets/posts/path-integral-sum.svg)

*图：固定端点 $(x_1,t_1)$ 与 $(x_2,t_2)$，对所有可能路径求和（纵轴为时间）*

每条路径都对应一个作用量

$$S[x]=\int_{t_1}^{t_2}L(x,\dot x)\,dt.$$

路径积分认为每一条路径都可能对粒子的演化产生贡献，具体来说，每条路径都对应一个由作用量决定的复因子

$$e^{iS[x]/\hbar}.$$

**Definition (Path Integral，路径积分)**

我们把所有固定端点的路径叠加起来，就得到所谓的从 $(x_1,t_1)$ 到 $(x_2,t_2)$ 的*路径积分*

$$K(x_2,t_2;x_1,t_1)=\int_{x(t_1)=x_1}^{x(t_2)=x_2}\mathcal{D}x(t)\;e^{iS[x]/\hbar}.$$

**Remark**

1. 这个路径积分计算出的结果的物理意义是：$K(x_2,t_2;x_1,t_1)$ 给出了从 $(x_1,t_1)$ 到 $(x_2,t_2)$ 的*跃迁振幅*。即在初态恰为 $|x_1\rangle$ 时，$K$ 就是这个振幅；粒子落在 $x_2$ 附近 $dx_2$ 内的概率是 $|K|^2dx_2$。初态一般地记为 $\psi(x_1,t_1)$ 时，末态振幅由各条路径的贡献叠加（干涉）而成：

   $$\psi(x_2,t_2)=\int dx_1\,K(x_2,t_2;x_1,t_1)\,\psi(x_1,t_1).$$

2. 从数学上看，$t_1$ 和 $t_2$ 时刻分别对应了一个 Hilbert 空间（实际上两者是同一个），路径积分给出了两个 Hilbert 空间之间的线性映射。

   具体来说，由 $(x_1,t_1) \to (x_2,t_2)$ 的路径积分的含义就是：$t_1$ 时刻 Hilbert 空间 $H_{t_1}$ 中的基底 $|x_1\rangle$ 映射到 $t_2$ 时刻 Hilbert 空间 $H_{t_2}$ 中的基底 $|x_2\rangle$ 的分量。总之，我们可以把路径积分想象为一个线性映射（或者干脆就是“矩阵”）。而具体固定两端的路径积分，就是矩阵中某个位置的分量。

   那么对于一般的量子叠加态

   $$|\phi\rangle=\int_{\mathbb{R}^n}dx\,\psi(x)\,|x\rangle$$

   到 $t_2$ 时刻 Hilbert 空间的线性映射，就是将路径积分给出的线性映射作用在 $t_1$ 时刻 Hilbert 空间中的态 $|\phi\rangle$ 上，即

   $$|\phi'\rangle = \hat{K} |\phi\rangle.$$

这样只要能够求出路径积分，我们便完全求解了这个量子系统，解决了时间演化的问题。

路径积分同样还可以对量子物理到经典物理的经典极限给出解释：$\hbar\to 0$ 时，$e^{iS/\hbar}$ 的相位在路径空间中剧烈振荡：相邻路径只要作用量差一点点，相位就完全错开，彼此相消。只有那些使作用量在附近变分为零的路径，其管状邻域内的相位才会同相，从而相干地保留下来：

$$K=\int\mathcal{D}x\,e^{iS[x]/\hbar}\;\xrightarrow{\ \hbar\to 0\ }\;\sum_{\mathrm{cl}}A_{\mathrm{cl}}\,e^{iS_{\mathrm{cl}}/\hbar},$$

求和遍历所有满足 $\delta S=0$ 的路径。

而 $\delta S[x_{\mathrm{cl}}]=0$ 正是第 1.1 节的作用量原理。所以最小作用量原理在这种观点下就是路径积分在 $\hbar\to 0$ 下的驻相近似。

### 1.3 量子场论中的路径积分

同样的做法在形式上可以立刻提升到量子场论中。主要的区别只在自由度的个数：量子力学里的 $x$ 是有限个自由度，而场 $\phi(t,\vec x)$ 在*每一个*空间点 $\vec x$ 上都有一个自由度。于是区别于量子力学，描述量子场论的数学对象是具有无限自由度的场。

形式上，我们做如下的替换

$$x\ \longrightarrow\ \phi,\qquad |x\rangle\ \longrightarrow\ |\phi\rangle,$$

位置本征态换成场本征态，$t$ 时刻的态写成波泛函的展开：

$$|\Psi\rangle=\int\mathcal{D}\phi\;\Psi[\phi]\,|\phi\rangle.$$

这里的 $\Psi[\phi]$ 就是量子场论里与波函数相对应的东西——*波泛函*。它接受一个场构型、输出一个数；相应的，$|\Psi[\phi]|^2$ 的物理意义可以被解释为 $t$ 时刻观测到该场构型的概率密度。

作用量也从一维积分变成对于拉格朗日密度的四维积分

$$S[\phi]=\int d^4x\,\mathcal{L}\bigl(\phi,\partial_\mu\phi\bigr).$$

此时的路径积分不再固定端点的两个位置，而是固定两端的场构型 $\phi_1,\phi_2$，对中间所有可能的场演化求和：

$$\int_{\phi_1}^{\phi_2}\mathcal{D}\phi\;\exp\left[\frac{i}{\hbar}S[\phi]\right].$$

---

## 第二章 陈-西蒙斯理论简介

### 2.1 拓扑量子场论

**Definition (Topological Field Theory，拓扑场论)**

如果同一个流形 $M$ 上的任意两个度规 $g,g'$ 给出相同的路径积分（有边界时：相同的两端之间的核），就称这套理论为*拓扑场论*。等价地，能动张量恒为零：

$$T^{\mu\nu}\equiv\frac{2}{\sqrt{g}}\frac{\delta S}{\delta g_{\mu\nu}}=0.$$

**Definition (Chern–Simons Theory，陈-西蒙斯理论)**

设 $M$ 是三维定向闭流形，$G$ 是紧致单李群（在导出琼斯多项式时取 $SU(2)$），$A$ 是 $M$ 上以 $\mathfrak{g}$ 为值的 $1$-形式，也就是一个联络。*陈-西蒙斯作用量*是

$$S_{\mathrm{CS}}[A]=\frac{k}{4\pi}\int_M\operatorname{Tr}\Bigl(A\wedge dA+\frac{2}{3}A\wedge A\wedge A\Bigr),\qquad k\in\mathbb{Z},$$

其中 $\operatorname{Tr}$ 取在基本表示上，$k$ 称为*能级*（level）。它有三个要点：

(1) 它不含度量。式子里只有 $d$、$\wedge$、$\operatorname{Tr}$，没有任何需要度量的地方。所以 $T^{\mu\nu}=0$，这是一个拓扑场论。

(2) 经典解是平坦联络。变分得到

$$\delta S_{\mathrm{CS}}=\frac{k}{2\pi}\int_M\operatorname{Tr}\bigl(\delta A\wedge F\bigr),\qquad F=dA+A\wedge A,$$

所以 $\delta S_{\mathrm{CS}}=0$ 等价于

$$F=0.$$

(3) 能级必须是整数。在规范变换

$$A\mapsto A^{g}=g^{-1}Ag+g^{-1}dg$$

下，

$$S_{\mathrm{CS}}[A^{g}]=S_{\mathrm{CS}}[A]+2\pi k\,w(g),\qquad w(g)\in\mathbb{Z},$$

其中

$$w(g)=\frac{1}{24\pi^2}\int_M\operatorname{Tr}(g^{-1}dg)^3$$

是 $g:M\to G$ 的绕数。于是 $e^{iS}$ 规范不变，当且仅当 $k\in\mathbb{Z}$。

### 2.2 陈-西蒙斯理论中的路径积分

为了求解陈-西蒙斯理论，我们把 $M$ 切成柱体 $\Sigma\times[0,T]$，于是 $\partial M=\Sigma_1\sqcup\Sigma_2$ 是两个同胚于 $\Sigma$ 的曲面。仿照前文，定义

$$K[A_2\,|\,A_1]=\int_{\substack{A|_{\Sigma_1}=A_1\\ A|_{\Sigma_2}=A_2}}\mathcal{D}A\;e^{iS_{\mathrm{CS}}[A]},$$

即两端曲面上的联络分别固定为 $A_1$、$A_2$，中间所有联络构型求和。

![固定两端曲面上的联络 A1、A2，对中间所有联络构型求和](assets/posts/cs-cobordism-paths.svg)

*图：固定两端曲面上的联络 $A_1$、$A_2$，对中间所有联络构型（示意为 $1,2,3$）求和*

这就是量子力学中传播子 $K(x_2,t_2;x_1,t_1)$ 的对应物，$A|_\Sigma$ 就是这个理论的位置变量，于是把 $t$ 时刻的位置 $x$ 换成 $\Sigma$ 上的联络 $A|_\Sigma$。而 $\Sigma$ 上所有联络构成的空间 $\mathcal{A}(\Sigma)$ 就是它的构型空间。

我们把量子力学与陈-西蒙斯理论做一个对照。

|  | 量子力学 | 陈-西蒙斯 |
|:--|:--|:--|
| 动力学变量 | $x(t)$ | 联络 $A(t)$（只含 $\Sigma$ 上的分量） |
| 构型空间 | $\mathbb{R}^n$ | $\mathcal{A}(\Sigma)$ |
| 作用量 | $\int\bigl(\frac{1}{2} m\dot x^2-V\bigr)\,dt$ | $\frac{k}{4\pi}\int\operatorname{Tr}\bigl(A\wedge dA+\frac{2}{3}A^3\bigr)$ |
| 经典方程 | $\ddot x+\omega^2x=0$ | $F=0$（平坦） |
| 传播子 | $K(x_2,t_2;x_1,t_1)$ | $K[A_2\,\vert\,A_1]$ |
| 能量 | 一般 $E_n\neq 0$ | $E_n=0$ |
| 经典极限 | $\hbar/S\to 0$ | $k\to\infty$ |

路径积分给出的是 TQFT 函子作用在态射上的部分，而作用在对象上的 TQFT 函子可以由平坦联络模空间上的几何量子化来实现。

公理化地说，陈-西蒙斯理论是一个 TQFT 函子

$$Z:\ \mathbf{Cob}_d\longrightarrow\mathbf{Hilb},$$

它把*配边范畴*送到 *Hilbert 空间范畴*：$\mathbf{Cob}_3$ 的对象是 $2$ 维闭流形，态射是 $3$ 维配边；$\mathbf{Hilb}$ 的对象是有限维 Hilbert 空间，态射是其中的有界线性映射。函子 $Z$ 保持复合、恒等与不交并。

|  | 配边范畴 $\mathbf{Cob}_3$ | Hilbert 空间范畴 $\mathbf{Hilb}$ |
|:--|:--|:--|
| 对象 | 闭曲面 $\Sigma$ | 平坦联络模空间的量子化 $\mathcal{H}(\Sigma)$ |
| 态射 | 配边 $M:\Sigma_1\to\Sigma_2$ | 路径积分 $Z(M):\mathcal{H}(\Sigma_1)\to\mathcal{H}(\Sigma_2)$ |
| 复合 | 沿 $\Sigma$ 粘合 $M_1\cup_{\Sigma}M_2$ | 路径积分复合 $Z(M_2)\circ Z(M_1)$ |
| 恒等 | 柱体 $\Sigma\times[0,1]$ | 恒等映射 |
| 张量积 | 不交并 $\Sigma_1\sqcup\Sigma_2$ | 张量积 $\mathcal{H}(\Sigma_1)\otimes\mathcal{H}(\Sigma_2)$ |
| 单位 | 空集 $\varnothing$ | $\mathbb{C}$ |

看一些陈-西蒙斯理论作为 TQFT 的性质。

**Proposition**

$Z(\cdot)$ 为路径积分，它给出两侧边界对应的 Hilbert 空间之间的线性映射。

（1）$M$ 为无边流形时。

此时的路径积分是

$$Z(M):\ \varnothing\longrightarrow\varnothing,\qquad k\longrightarrow k,$$

对应给出了一个数（单位元在映射下的像），称为 $M$ 上的*配分函数*。

（2）$M$ 仅一侧带边。

此时

$$\varnothing\longrightarrow \Sigma,\qquad k\longrightarrow\mathcal{H}(\Sigma),$$

给出了 $\mathcal{H}(\Sigma)$ 中的一个向量；而对 $\Sigma^*$ 有

$$\Sigma^*\longrightarrow\varnothing,\qquad \mathcal{H}(\Sigma)^{*}\longrightarrow k,$$

给出了 $\mathcal{H}(\Sigma)$ 中的一个对偶向量。

**Remark**

此处的 $M$ 中都可以带有纽结，因此插入威尔逊算符的路径积分给出了纽结的不变量信息。

### 2.3 由陈-西蒙斯理论导出琼斯多项式

现在我们来考虑纽结的琼斯多项式是如何自然出现在陈-西蒙斯理论中的。

**Definition (Wilson Loop Operator，威尔逊圈算符)**

设 $L\subset S^3$ 是定向链环，$R$ 是 $G$ 的一个表示。沿 $L$ 插入 Wilson 圈

$$W_R(L)=\operatorname{Tr}_R\operatorname{P}\exp\oint_L A.$$

再把它放进路径积分，计算这个算符的期望值

$$\langle W_R(L)\rangle=\frac{1}{Z(S^3)}\int\mathcal{D}A\;W_R(L)\,e^{iS_{\mathrm{CS}}[A]},$$

其中

$$Z(S^3)=\int\mathcal{D}A\,e^{iS_{\mathrm{CS}}[A]}.$$

**Remark**

1. 威尔逊圈算符的期望值是拓扑不变量。$S_{\mathrm{CS}}$ 与测度 $\mathcal{D}A$ 都不含度量，所以 $(S^3,L)$ 的同痕不改变 $\langle W_R(L)\rangle$。于是每给出一个 $k$ 和一个 $R$，就得到一个链环不变量。接下来我们就要说明这就是琼斯多项式。
2. 取 $t=e^{2\pi i/(k+2)}$。实际上，这就是琼斯多项式中的参数 $t$。

我们接下来要从三维拓扑量子场论（陈-西蒙斯理论）中定义出琼斯多项式。

**Definition (Jones Polynomial，琼斯多项式)**

$S^3$ 中纽结 $L$ 的琼斯多项式定义为

$$J_t(L)=\frac{Z(L)}{Z(\varnothing)},\qquad t=\exp\Bigl(\frac{2\pi i}{k+h^\vee}\Bigr),$$

其中 $Z(L)$ 是带 $L$ 的 $S^3$ 的配分函数，$Z(\varnothing)$ 是带 unknot 的 $S^3$ 的配分函数，$h^\vee$ 为对偶 Coxeter 数。

**Remark**

由此定义显然有 $J_t(\bigcirc)=1$，从而在此定义下的琼斯多项式是自动归一化的。

下面我们只要证明如此定义的 Jones 多项式还满足拆接关系，那么这个定义确与我们熟悉的从投影定义出的琼斯多项式相同。

**Proof.**

考虑 $S^3$ 中一个纽结的局部交叉，例如三叶结。取一个与它横截相交于四点的 $S^2$，它把带纽结的 $S^3$ 分割为两个以 $S^2$ 为边的流形 $B_L$、$B_R$；只考虑右侧的局部交叉 $B_R$（见下图）。

![分割 S3 中的纽结](assets/posts/witten-fig7ab.png)

*图：分割 $S^3$ 中的纽结（图源：Witten, Quantum Field Theory and the Jones Polynomial, 1989, Fig. 8）*

$B_R$ 给出 $\mathcal{H}(S^2)$ 中的一个对偶向量，记为 $\psi_1$。再考虑另外两个球体（带穿线纽结）。它们具有不同的交叉方式，因此分别给出不同的对偶向量 $\psi_2$、$\psi_3$（见下图）。

![拆接关系](assets/posts/witten-fig7.png)

*图：拆接关系（图源：Witten, Quantum Field Theory and the Jones Polynomial, 1989, Fig. 8）*

这里我们需要一个来自于对平坦联络模空间做几何量子化的过程得到的结论，我们断言：

**Claim.** 带四个穿刺点的 $S^2$ 的 Hilbert 空间是 $2$ 维的。

于是在二维空间中的三个向量 $\psi_1,\psi_2,\psi_3$ 必定线性相关，即存在 $\alpha,\beta,\gamma\in k$（且不全为零）使得

$$\alpha\psi_1+\beta\psi_2+\gamma\psi_3=0.$$

同时作用 $B_L$ 对应的 $\mathcal{H}(S^2)$ 向量，即有

$$\alpha Z(L_1)+\beta Z(\bigcirc)+\gamma Z(L_2)=0,$$

再同时除以平凡结在真空中的路径积分

$$Z(\bigcirc)$$

就得到了三个纽结的琼斯多项式的关系

$$\boxed{\;\alpha J_t(L_1)+\beta J_t(\bigcirc)+\gamma J_t(L_2)=0.\;}$$

事实上，在陈-西蒙斯理论中可以具体计算出 $\alpha,\beta,\gamma$ 的值。我们断言：

**Claim.** $\alpha=-t$，$\beta=t^{1/2}-t^{-1/2}$，$\gamma=t^{-1}$，成立。

因此确实得到了琼斯多项式的拆接关系，从而 $J_t(L)$ 为 Jones 多项式。

∎

---

## 附录 A 从 Schrödinger/Heisenberg 绘景下导出路径积分

在非相对论量子力学中：

- **Schrödinger 绘景下**

  对于每一空间点 $x$，都有一位置算符 $\hat{x}$ 及其对应的本征矢量 $|x\rangle$ 使得

  $$\hat{x} |x\rangle = x |x\rangle.$$

  位置本征态与波函数内积给出函数值

  $$\langle x | \psi\rangle = \psi(x) \qquad (\text{某时间 } t \text{ 下}).$$

  波函数的演化则由演化算符给出

  $$\psi(x, t_2) = U(t_2, t_1)\,\psi(x, t_1).$$

- **Heisenberg 绘景下**

  由于算符随时间演化，存在时间 $t$ 的位置算符 $\hat{x}(t)$ 及其本征矢量 $|x, t\rangle$。

  传播子定义为

  $$K(x_2, t_2; x_1, t_1) \equiv \langle x_2, t_2 | x_1, t_1\rangle.$$

  回到 Schrödinger 绘景下，利用传播子，我们可完全求解这个量子力学体系：

  $$\begin{aligned}
  \psi(x_2, t_2) &= \langle x_2, t_2 | \psi\rangle \\
  (\text{插入恒等算符}) &= \int dx_1\, \langle x_2, t_2 | x_1, t_1\rangle \langle x_1, t_1 | \psi\rangle \\
  &= \int dx_1\, K(x_2, t_2; x_1, t_1)\, \psi(x_1, t_1).
  \end{aligned}$$

薛定谔绘景中，哈密顿算符 $\hat{H} = \frac{\hat{p}^2}{2m} + V(\hat{x})$，传播子：

$$K(x_2, t_2; x_1, t_1) = \langle x_2, t_2 | x_1, t_1\rangle = \langle x_2 | e^{-i\hat{H}(t_2 - t_1)} | x_1\rangle.$$

我们现在的目的就是利用路径积分方法来给出传播子的具体形式。

首先由投影算符的完备性有

$$\int dx\, |x\rangle \langle x| = 1.$$

把从 $(x_1, t_1)$ 到 $(x_2, t_2)$ 的时间演化均分为 $N$ 段，设中间时刻与位置为

$$t_1 = t_{(0)} < t_{(1)} < \cdots < t_{(N)} = t_2, \qquad x_{(0)} = x_1,\ x_{(N)} = x_2,$$

即

$$\hat{U}(t_2 - t_1) = e^{-i\hat{H}(t_2 - t_1)} = (e^{-i\hat{H}\Delta t})^N.$$

则传播子

$$K = \langle x_2 | e^{-i\hat{H}\Delta t} \cdots e^{-i\hat{H}\Delta t} | x_1\rangle.$$

在每段时间演化中都插入恒等算符的投影分解，则

$$K = \int dx_{(1)} \cdots dx_{(N-1)} \langle x_2 | e^{-i\hat{H}\Delta t} | x_{(N-1)}\rangle \cdots \langle x_{(1)} | e^{-i\hat{H}\Delta t} | x_1\rangle.$$

考虑 $\langle x_{(i+1)} | e^{-i\hat{H}\Delta t} | x_{(i)}\rangle$ 在 $\Delta t \to 0$ 时，算符 $\hat{U}(\Delta t)$ 可近似分解为

$$\hat{U}(\Delta t) = \exp\Bigl[ -i\Delta t \Bigl( \frac{\hat{p}^2}{2m} + V(\hat{x}) \Bigr) \Bigr] = e^{-i\Delta t \frac{\hat{p}^2}{2m}} \cdot e^{-i\Delta t V(\hat{x})}.$$

于是可计算得

$$\begin{aligned}
&\langle x_{(i+1)} | e^{-i\Delta t \frac{\hat{p}^2}{2m}} e^{-i\Delta t V(\hat{x})} | x_{(i)}\rangle \\
&= \sqrt{\frac{m}{2\pi i\Delta t}} \exp\Bigl[ \frac{im}{2} \Bigl( \frac{x_{(i+1)} - x_{(i)}}{\Delta t} \Bigr)^2 \Delta t - i\Delta t\, V(x_{(i)}) \Bigr].
\end{aligned}$$

现在考虑如下由 $(x_1, t_1)$ 至 $(x_2, t_2)$ 的路径 $x(t)$，$x(t)$ 使得 $x(t_{(i)}) = x_{(i)}$，那么上述的项

$$\frac{m}{2} \Bigl( \frac{x_{(i+1)} - x_{(i)}}{\Delta t} \Bigr)^2 - V(x_{(i)})$$

就可以考虑为路径 $x(t)$ 在 $(x_{(i)}, t_{(i)})$ 处的拉格朗日量

$$L(x, \dot{x})|_{t = t_{(i)}}.$$

于是传播子写为

$$K = \lim_{N \to \infty} \Bigl( \sqrt{\frac{m}{2\pi i\Delta t}} \Bigr)^N \int dx_{(1)} \cdots dx_{(N-1)} \exp\Bigl( i\Delta t \sum_{i=1}^{N} L|_{t = t_{(i)}} \Bigr).$$

对 $x_{(i)}$ 的积分可考虑为对所有可能的路径求和，记作

$$\mathcal{D}x(t) = \Bigl( \sqrt{\frac{m}{2\pi i\Delta t}} \Bigr)^N dx_{(1)} \cdots dx_{(N-1)}, \qquad (N \to \infty).$$

$$\Rightarrow\ K = \int \mathcal{D}x(t) \exp\Bigl[ i \int dt\, L(x, \dot{x}) \Bigr] = \int \mathcal{D}x(t) \exp\bigl[ i S[x(t)] \bigr],$$

其中 $x(t)$ 代表固定两端点 $(x_1, t_1)$、$(x_2, t_2)$ 的所有路径，每条路径的权重由作用量 $S[x(t)]$ 给出。

路径积分是一种与 Schrödinger/Heisenberg 绘景等价的量子力学体系。可以证明传播子 $K$ 也满足 Schrödinger 方程

$$i\partial_t K = -\frac{1}{2m} \partial_x^2 K + V(x) K.$$
