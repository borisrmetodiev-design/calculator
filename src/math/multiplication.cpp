#include <iostream>

extern "C" double multiply(double a, double b) {
    return a * b;
}

int main() {
    double x, y;
    std::cin >> x >> y;
    std::cout << multiply(x, y) << std::endl;
    return 0;
}