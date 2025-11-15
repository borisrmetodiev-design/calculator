#include <iostream>

extern "C" double subtract(double a, double b) {
    return a - b;
}

int main() {
    double x, y;
    std::cin >> x >> y;
    std::cout << subtract(x, y) << std::endl;
    return 0;
}